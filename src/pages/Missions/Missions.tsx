// src/pages/Missions/Missions.tsx
import { useState, useRef } from 'react';
import { 
  Camera, Clock, MapPin, ChevronRight, 
  CheckCircle, XCircle, Phone, Upload, Image, Video, 
  Send, Calendar, DollarSign, MessageCircle,
  Search, SlidersHorizontal, X, Trash2,
  Star, Download, Building2,
  Sparkles, Shield, Award, TrendingUp, Zap
} from 'lucide-react';
import './Missions.css';

// Types
interface Message {
  id: number;
  auteur: string;
  message: string;
  date: string;
  lu: boolean;
}

interface Fichier {
  id: number;
  nom: string;
  type: 'photo' | 'video' | 'document';
  url: string;
  taille: string;
  dateUpload: string;
  thumbnail?: string;
}

interface Mission {
  id: number;
  titre: string;
  agence: {
    id: number;
    nom: string;
    contact: string;
    email: string;
    telephone: string;
    logo: string;
    cover?: string;
    verified: boolean;
    rating: number;
    totalMissions: number;
  };
  date: string;
  heure: string;
  lieu: string;
  statut: 'pending' | 'accepted' | 'completed' | 'refused' | 'paid';
  livraisonStatut: 'not_delivered' | 'in_progress' | 'delivered';
  montant: number;
  fraisDeplacement: number;
  description: string;
  motifRefus?: string;
  messages: Message[];
  fichiers: Fichier[];
  equipements?: string[];
  priority?: 'high' | 'medium' | 'low';
}

// Images gratuites (Picsum - toujours disponibles et légales)
const getRandomImage = (id: number, size: number = 80) => {
  return `https://picsum.photos/id/${id}/${size}/${size}`;
};

const getRandomCover = (id: number) => {
  return `https://picsum.photos/id/${id}/800/200`;
};

// Données mockées avec images gratuites
const mockMissions: Mission[] = [
  {
    id: 1,
    titre: 'Shooting immobilier de luxe - Penthouse Marais',
    agence: {
      id: 1,
      nom: 'Agence Horizon Premium',
      contact: 'Sophie Martin',
      email: 'contact@agence-horizon.fr',
      telephone: '+33 1 40 20 30 40',
      logo: getRandomImage(20, 80),
      cover: getRandomCover(20),
      verified: true,
      rating: 4.9,
      totalMissions: 128,
    },
    date: '22 mai 2026',
    heure: '10:00',
    lieu: 'Paris 4e - Le Marais',
    statut: 'pending',
    livraisonStatut: 'not_delivered',
    montant: 1890,
    fraisDeplacement: 45,
    description: 'Mission exclusive pour un penthouse de 250m² avec vue panoramique sur Paris. Photos intérieures et extérieures pour catalogue de luxe.',
    equipements: ['Drone', 'Objectif grand angle', 'Éclairage professionnel'],
    priority: 'high',
    messages: [
      { id: 1, auteur: 'Agence Horizon Premium', message: 'Mission prioritaire !', date: '09:30', lu: false },
    ],
    fichiers: [],
  },
  {
    id: 2,
    titre: 'Photos corporate - Direction générale',
    agence: {
      id: 2,
      nom: 'Studio Vision Pro',
      contact: 'Thomas Bernard',
      email: 'thomas@studiovision.fr',
      telephone: '+33 1 42 00 12 34',
      logo: getRandomImage(26, 80),
      cover: getRandomCover(26),
      verified: true,
      rating: 4.8,
      totalMissions: 94,
    },
    date: '24 mai 2026',
    heure: '14:00',
    lieu: 'Paris 8e - Siège social',
    statut: 'accepted',
    livraisonStatut: 'in_progress',
    montant: 2450,
    fraisDeplacement: 0,
    description: 'Portraits professionnels pour 15 cadres dirigeants. Retouches incluses. Livraison sous 48h.',
    equipements: ['Fond neutre', 'Éclairage studio', 'Reflecteurs'],
    priority: 'medium',
    messages: [],
    fichiers: [],
  },
  {
    id: 3,
    titre: 'Reportage architecture - Tour First',
    agence: {
      id: 3,
      nom: 'Agence Lumière Art',
      contact: 'Claire Petit',
      email: 'claire@agence-lumiere.fr',
      telephone: '+33 1 44 50 60 70',
      logo: getRandomImage(30, 80),
      cover: getRandomCover(30),
      verified: true,
      rating: 5.0,
      totalMissions: 56,
    },
    date: '28 mai 2026',
    heure: '08:30',
    lieu: 'La Défense - Tour First',
    statut: 'completed',
    livraisonStatut: 'delivered',
    montant: 3250,
    fraisDeplacement: 25,
    description: 'Reportage architectural complet de la Tour First pour le site web de l\'entreprise. Photos intérieures et extérieures.',
    equipements: ['Drone', 'Objectif tilt-shift', 'Trépied carbone'],
    priority: 'high',
    messages: [
      { id: 1, auteur: 'Moi', message: 'Photos livrées avec retouches haute définition.', date: '19 mai', lu: true },
      { id: 2, auteur: 'Agence Lumière Art', message: 'Travail exceptionnel ! Merci beaucoup.', date: '20 mai', lu: true },
    ],
    fichiers: [
      { id: 1, nom: 'tour_first_pano.jpg', type: 'photo', url: getRandomImage(104, 200), taille: '8.4 MB', dateUpload: '19 mai 2026', thumbnail: getRandomImage(104, 100) },
      { id: 2, nom: 'facade_night.mp4', type: 'video', url: '#', taille: '45.2 MB', dateUpload: '19 mai 2026' },
    ],
  },
  {
    id: 4,
    titre: 'Mariage - Domaine de Chantilly',
    agence: {
      id: 1,
      nom: 'Agence Horizon Premium',
      contact: 'Sophie Martin',
      email: 'contact@agence-horizon.fr',
      telephone: '+33 1 40 20 30 40',
      logo: getRandomImage(40, 80),
      cover: getRandomCover(40),
      verified: true,
      rating: 4.9,
      totalMissions: 128,
    },
    date: '10 juin 2026',
    heure: '09:00',
    lieu: 'Chantilly, Oise',
    statut: 'pending',
    livraisonStatut: 'not_delivered',
    montant: 1850,
    fraisDeplacement: 60,
    description: 'Reportage photo de mariage complet. De la préparation à la soirée.',
    equipements: ['Appareil haute résolution', 'Flash externe', 'Objectifs multiples'],
    priority: 'high',
    messages: [],
    fichiers: [],
  },
];

type TabType = 'all' | 'pending' | 'accepted' | 'completed';

export default function Missions() {
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showRefuseModal, setShowRefuseModal] = useState(false);
  const [refuseReason, setRefuseReason] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [filesToUpload, setFilesToUpload] = useState<File[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filtrer les missions
  const filteredMissions = missions.filter(mission => {
    if (activeTab !== 'all' && mission.statut !== activeTab) return false;
    if (searchQuery && !mission.titre.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !mission.agence.nom.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Statistiques
  const stats = {
    all: missions.length,
    pending: missions.filter(m => m.statut === 'pending').length,
    accepted: missions.filter(m => m.statut === 'accepted').length,
    completed: missions.filter(m => m.statut === 'completed').length,
    totalRevenue: missions.reduce((sum, m) => sum + m.montant, 0),
  };

  // Configuration des statuts
  const getStatutConfig = (statut: string) => {
    const configs: Record<string, { label: string; icon: any; color: string; bg: string }> = {
      pending: { label: 'En attente', icon: Clock, color: '#f59e0b', bg: '#fef3c7' },
      accepted: { label: 'Confirmée', icon: CheckCircle, color: '#10b981', bg: '#d1fae5' },
      completed: { label: 'Terminée', icon: Sparkles, color: '#8b5cf6', bg: '#ede9fe' },
      refused: { label: 'Refusée', icon: XCircle, color: '#ef4444', bg: '#fee2e2' },
      paid: { label: 'Payée', icon: Award, color: '#06b6d4', bg: '#cffafe' },
    };
    return configs[statut] || configs.pending;
  };

  // Configuration priorité
  const getPriorityConfig = (priority?: string) => {
    if (!priority) return null;
    const configs: Record<string, { label: string; icon: any; color: string; bg: string }> = {
      high: { label: 'Haute priorité', icon: Zap, color: '#ef4444', bg: '#fee2e2' },
      medium: { label: 'Priorité moyenne', icon: Clock, color: '#f59e0b', bg: '#fef3c7' },
      low: { label: 'Priorité basse', icon: Shield, color: '#10b981', bg: '#d1fae5' },
    };
    return configs[priority];
  };

  // Accepter mission
  const accepterMission = async () => {
    if (!selectedMission) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 500));
    setMissions(missions.map(m => 
      m.id === selectedMission.id ? { ...m, statut: 'accepted' } : m
    ));
    setSelectedMission({ ...selectedMission, statut: 'accepted' });
    setIsLoading(false);
    setShowDetail(false);
  };

  // Refuser mission
  const refuserMission = () => {
    if (!selectedMission || !refuseReason.trim()) return;
    setMissions(missions.map(m => 
      m.id === selectedMission.id ? { ...m, statut: 'refused', motifRefus: refuseReason } : m
    ));
    setShowRefuseModal(false);
    setShowDetail(false);
    setRefuseReason('');
  };

  // Envoyer message
  const envoyerMessage = () => {
    if (!newMessage.trim() || !selectedMission) return;
    const msg = {
      id: Date.now(),
      auteur: 'Moi',
      message: newMessage,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      lu: true,
    };
    setMissions(missions.map(m =>
      m.id === selectedMission.id ? { ...m, messages: [...m.messages, msg] } : m
    ));
    setSelectedMission({ ...selectedMission, messages: [...selectedMission.messages, msg] });
    setNewMessage('');
  };

  // Upload fichiers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFilesToUpload([...filesToUpload, ...Array.from(e.target.files)]);
    }
  };

  // Livrer fichiers
  const livrerFichiers = async () => {
    if (!selectedMission || filesToUpload.length === 0) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    
    const nouveauxFichiers: Fichier[] = filesToUpload.map((file, i) => ({
      id: Date.now() + i,
      nom: file.name,
      type: file.type.startsWith('image/') ? 'photo' : file.type.startsWith('video/') ? 'video' : 'document',
      url: URL.createObjectURL(file),
      taille: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      dateUpload: new Date().toLocaleDateString(),
    }));

    setMissions(missions.map(m =>
      m.id === selectedMission.id ? { 
        ...m, 
        fichiers: [...m.fichiers, ...nouveauxFichiers], 
        livraisonStatut: 'delivered', 
        statut: 'completed' 
      } : m
    ));
    
    setSelectedMission({ 
      ...selectedMission, 
      fichiers: [...selectedMission.fichiers, ...nouveauxFichiers], 
      livraisonStatut: 'delivered', 
      statut: 'completed' 
    });
    
    setFilesToUpload([]);
    setShowUploadModal(false);
    setIsLoading(false);
  };

  // Nombre de messages non lus
  const getUnreadCount = (mission: Mission) => {
    return mission.messages.filter(m => m.auteur !== 'Moi' && !m.lu).length;
  };

  return (
    <div className="missions-premium">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      )}

      {/* Hero Section */}
      <div className="missions-hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-particles"></div>
        </div>
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Plateforme Photographe Premium</span>
            </div>
            <h1>Mes Missions</h1>
            <p>Gérez vos missions, livrez vos créations et suivez vos revenus</p>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-icon">
                <TrendingUp size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.totalRevenue} €</span>
                <span className="stat-label">Revenus totaux</span>
              </div>
            </div>
            <div className="hero-stat">
              <div className="stat-icon">
                <Award size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.completed}</span>
                <span className="stat-label">Missions réussies</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="premium-search-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Rechercher une mission..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
          </div>
          <button className={`filter-toggle ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={18} />
          </button>
        </div>
        
        {showFilters && (
          <div className="filters-panel">
            <div className="filter-group">
              <label>Date</label>
              <select>
                <option>Toutes les dates</option>
                <option>Cette semaine</option>
                <option>Ce mois</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Montant</label>
              <select>
                <option>Tous les montants</option>
                <option>Moins de 1000€</option>
                <option>1000€ - 2000€</option>
                <option>Plus de 2000€</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Priorité</label>
              <select>
                <option>Toutes</option>
                <option>Haute priorité</option>
                <option>Priorité moyenne</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Premium Tabs */}
      <div className="premium-tabs">
        <button 
          className={`premium-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          <span className="tab-icon">📋</span>
          <span>Toutes</span>
          <span className="tab-count">{stats.all}</span>
        </button>
        <button 
          className={`premium-tab ${activeTab === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveTab('pending')}
        >
          <span className="tab-icon">⏳</span>
          <span>En attente</span>
          <span className="tab-count">{stats.pending}</span>
        </button>
        <button 
          className={`premium-tab ${activeTab === 'accepted' ? 'active' : ''}`}
          onClick={() => setActiveTab('accepted')}
        >
          <span className="tab-icon">✅</span>
          <span>En cours</span>
          <span className="tab-count">{stats.accepted}</span>
        </button>
        <button 
          className={`premium-tab ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          <span className="tab-icon">✨</span>
          <span>Terminées</span>
          <span className="tab-count">{stats.completed}</span>
        </button>
      </div>

      {/* Missions Grid */}
      <div className="missions-grid">
        {filteredMissions.map((mission) => {
          const statutConfig = getStatutConfig(mission.statut);
          const StatutIcon = statutConfig.icon;
          const priorityConfig = getPriorityConfig(mission.priority);
          const unreadCount = getUnreadCount(mission);
          
          return (
            <div 
              key={mission.id} 
              className={`mission-premium-card ${mission.priority === 'high' ? 'priority-high' : ''}`}
              onClick={() => {
                setSelectedMission(mission);
                setShowDetail(true);
              }}
            >
              <div className="card-header">
                <div className="agency-info">
                  <img src={mission.agence.logo} alt={mission.agence.nom} className="agency-logo" 
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/1/80/80'; }} />
                  <div className="agency-details">
                    <div className="agency-name">
                      {mission.agence.nom}
                      {mission.agence.verified && <CheckCircle size={12} className="verified-badge" />}
                    </div>
                    <div className="agency-rating">
                      <Star size={10} fill="#fbbf24" stroke="#fbbf24" />
                      <span>{mission.agence.rating}</span>
                      <span className="agency-missions">({mission.agence.totalMissions} missions)</span>
                    </div>
                  </div>
                </div>
                <div className="status-badge" style={{ background: statutConfig.bg, color: statutConfig.color }}>
                  <StatutIcon size={12} />
                  <span>{statutConfig.label}</span>
                </div>
              </div>

              <div className="card-body">
                <h3 className="mission-title">{mission.titre}</h3>
                <p className="mission-description">{mission.description.substring(0, 80)}...</p>
                
                <div className="mission-meta-grid">
                  <div className="meta-item">
                    <Calendar size={12} />
                    <span>{mission.date}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={12} />
                    <span>{mission.heure}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={12} />
                    <span>{mission.lieu}</span>
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <div className="price-tag">
                  <span className="price-value">{mission.montant} €</span>
                  <span className="price-label">TTC</span>
                </div>
                <div className="card-actions">
                  {unreadCount > 0 && (
                    <div className="message-badge">
                      <MessageCircle size={12} />
                      <span>{unreadCount}</span>
                    </div>
                  )}
                  {priorityConfig && (
                    <div className="priority-badge" style={{ background: priorityConfig.bg, color: priorityConfig.color }}>
                      <priorityConfig.icon size={10} />
                      <span>{priorityConfig.label}</span>
                    </div>
                  )}
                  <div className="view-button">
                    <span>Détails</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredMissions.length === 0 && (
          <div className="empty-premium-state">
            <div className="empty-icon">📸</div>
            <h3>Aucune mission trouvée</h3>
            <p>Vous n'avez pas encore de missions dans cette catégorie</p>
          </div>
        )}
      </div>

      {/* Modal Détail */}
      {showDetail && selectedMission && (
        <div className="premium-modal-overlay" onClick={() => setShowDetail(false)}>
          <div className="premium-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-cover">
              <img src={selectedMission.agence.cover || selectedMission.agence.logo} alt="" 
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/20/800/200'; }} />
              <button className="modal-close-btn" onClick={() => setShowDetail(false)}>✕</button>
            </div>

            <div className="modal-content-premium">
              <div className="modal-agency-header">
                <img src={selectedMission.agence.logo} alt="" className="modal-agency-logo" 
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/id/20/80/80'; }} />
                <div className="modal-agency-info">
                  <h3>{selectedMission.agence.nom}</h3>
                  <div className="agency-contact-row">
                    <Star size={12} fill="#fbbf24" />
                    <span>{selectedMission.agence.rating}</span>
                    <span className="sep">•</span>
                    <span>{selectedMission.agence.totalMissions} missions</span>
                  </div>
                  {(selectedMission.statut === 'accepted' || selectedMission.statut === 'completed') && (
                    <a href={`tel:${selectedMission.agence.telephone}`} className="phone-link">
                      <Phone size={12} />
                      {selectedMission.agence.telephone}
                    </a>
                  )}
                </div>
              </div>

              {/* (Le reste du modal est identique à la version précédente) */}
              <div className="modal-section">
                <h4>📋 Détails de la mission</h4>
                <div className="details-grid">
                  <div className="detail">
                    <Calendar size={14} />
                    <span>{selectedMission.date} à {selectedMission.heure}</span>
                  </div>
                  <div className="detail">
                    <MapPin size={14} />
                    <span>{selectedMission.lieu}</span>
                  </div>
                  <div className="detail">
                    <DollarSign size={14} />
                    <span>{selectedMission.montant}€ + {selectedMission.fraisDeplacement}€ frais</span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h4>📝 Description</h4>
                <p>{selectedMission.description}</p>
              </div>

              {selectedMission.equipements && selectedMission.equipements.length > 0 && (
                <div className="modal-section">
                  <h4>🎯 Équipement requis</h4>
                  <div className="equipments-list">
                    {selectedMission.equipements.map(e => (
                      <span key={e} className="equipment-tag">{e}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedMission.statut === 'pending' && (
                <div className="modal-actions-premium">
                  <button className="btn-premium-accept" onClick={accepterMission}>
                    <CheckCircle size={16} />
                    Accepter la mission
                  </button>
                  <button className="btn-premium-refuse" onClick={() => {
                    setShowRefuseModal(true);
                    setShowDetail(false);
                  }}>
                    <XCircle size={16} />
                    Refuser
                  </button>
                </div>
              )}

              {selectedMission.statut === 'accepted' && (
                <button className="btn-premium-start" onClick={() => setShowUploadModal(true)}>
                  <Upload size={16} />
                  Commencer la livraison
                </button>
              )}

              {selectedMission.fichiers.length > 0 && (
                <div className="modal-section">
                  <h4>📁 Fichiers livrés ({selectedMission.fichiers.length})</h4>
                  <div className="fichiers-premium-grid">
                    {selectedMission.fichiers.map(file => (
                      <div key={file.id} className="fichier-premium-card">
                        <Image size={20} />
                        <div className="fichier-info">
                          <span>{file.nom}</span>
                          <small>{file.taille}</small>
                        </div>
                        <button className="download-btn">
                          <Download size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="modal-section">
                <h4>💬 Messages</h4>
                <div className="messages-container">
                  {selectedMission.messages.length === 0 && (
                    <div className="no-messages">Aucun message pour le moment</div>
                  )}
                  {selectedMission.messages.map(msg => (
                    <div key={msg.id} className={`message-bubble ${msg.auteur === 'Moi' ? 'sent' : 'received'}`}>
                      <div className="message-text">{msg.message}</div>
                      <div className="message-time">{msg.date}</div>
                    </div>
                  ))}
                </div>
                <div className="message-input-premium">
                  <input 
                    type="text" 
                    placeholder="Écrivez votre message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && envoyerMessage()}
                  />
                  <button onClick={envoyerMessage}>
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Refus */}
      {showRefuseModal && (
        <div className="premium-modal-overlay" onClick={() => setShowRefuseModal(false)}>
          <div className="premium-modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-small-header">
              <h3>Refuser la mission</h3>
              <button className="close-btn" onClick={() => setShowRefuseModal(false)}>✕</button>
            </div>
            <div className="modal-small-body">
              <textarea 
                placeholder="Veuillez indiquer le motif du refus..."
                value={refuseReason}
                onChange={(e) => setRefuseReason(e.target.value)}
                rows={4}
              />
              <div className="modal-small-actions">
                <button className="btn-secondary" onClick={() => setShowRefuseModal(false)}>Annuler</button>
                <button className="btn-danger" onClick={refuserMission} disabled={!refuseReason.trim()}>
                  Confirmer le refus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Upload */}
      {showUploadModal && selectedMission && (
        <div className="premium-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="premium-modal-upload" onClick={(e) => e.stopPropagation()}>
            <div className="modal-upload-header">
              <h3>Livrer les fichiers - {selectedMission.titre}</h3>
              <button className="close-btn" onClick={() => setShowUploadModal(false)}>✕</button>
            </div>
            <div className="modal-upload-body">
              <div className="upload-zone-premium" onClick={() => fileInputRef.current?.click()}>
                <input type="file" multiple ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} />
                <Upload size={40} />
                <span>Cliquez ou glissez vos fichiers ici</span>
                <small>Photos, vidéos (max 100MB par fichier)</small>
              </div>
              
              {filesToUpload.length > 0 && (
                <div className="upload-preview">
                  <h4>Fichiers à livrer ({filesToUpload.length})</h4>
                  <div className="premium-file-list">
                    {filesToUpload.map((file, i) => (
                      <div key={i} className="premium-file-item">
                        {file.type.startsWith('image/') ? <Image size={16} /> : <Video size={16} />}
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
                        <button onClick={() => setFilesToUpload(filesToUpload.filter((_, idx) => idx !== i))}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button className="btn-premium-livrer" onClick={livrerFichiers}>
                    Livrer automatiquement ({filesToUpload.length} fichier(s))
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
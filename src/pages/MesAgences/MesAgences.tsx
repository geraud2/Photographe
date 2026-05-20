import { useState } from 'react';
import { Building2, Star, Phone, Mail, MessageCircle, X, Send, Calendar, Award, TrendingUp, Clock } from 'lucide-react';
import './MesAgences.css';

// Types
interface Message {
  id: number;
  auteur: string;
  message: string;
  date: string;
  lu: boolean;
}

interface Agence {
  id: number;
  nom: string;
  contact: string;
  email: string;
  telephone: string;
  missionsTotal: number;
  missionsTerminees: number;
  enCours: number;
  note: number;
  tempsReponse: string;
  specialite: string;
  logo: string;
  derniereMission: string;
  messages: Message[];
}

const mockAgences: Agence[] = [
  {
    id: 1,
    nom: 'Agence Horizon',
    contact: 'Sophie Martin',
    email: 'contact@agence-horizon.fr',
    telephone: '+33 1 40 20 30 40',
    missionsTotal: 18,
    missionsTerminees: 15,
    enCours: 3,
    note: 4.9,
    tempsReponse: '< 2h',
    specialite: 'Mariage & Événementiel',
    logo: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    derniereMission: '12 mai 2026',
    messages: [
      { id: 1, auteur: 'Agence Horizon', message: 'Bonjour, super travail sur la dernière mission !', date: '10:30', lu: true },
      { id: 2, auteur: 'Moi', message: 'Merci beaucoup ! Au plaisir de retravailler avec vous.', date: '10:32', lu: true },
      { id: 3, auteur: 'Agence Horizon', message: 'Nous avons une nouvelle mission pour le 15 juin, intéressé ?', date: '09:15', lu: false }
    ]
  },
  {
    id: 2,
    nom: 'Studio Vision',
    contact: 'Thomas Bernard',
    email: 'thomas@studiovision.fr',
    telephone: '+33 1 42 00 12 34',
    missionsTotal: 9,
    missionsTerminees: 7,
    enCours: 2,
    note: 4.7,
    tempsReponse: '< 4h',
    specialite: 'Corporate & Produit',
    logo: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    derniereMission: '28 avril 2026',
    messages: [
      { id: 1, auteur: 'Moi', message: 'Bonjour Thomas, les photos de la session produit sont prêtes.', date: '14:20', lu: true },
      { id: 2, auteur: 'Studio Vision', message: 'Parfait, je les ai bien reçues !', date: '15:45', lu: true }
    ]
  },
  {
    id: 3,
    nom: 'Agence Lumière',
    contact: 'Claire Petit',
    email: 'claire@agence-lumiere.fr',
    telephone: '+33 1 44 50 60 70',
    missionsTotal: 5,
    missionsTerminees: 4,
    enCours: 1,
    note: 4.8,
    tempsReponse: '< 1h',
    specialite: 'Art & Culture',
    logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
    derniereMission: '03 mai 2026',
    messages: [
      { id: 1, auteur: 'Agence Lumière', message: 'Félicitations pour l\'exposition !', date: 'hier', lu: true },
      { id: 2, auteur: 'Moi', message: 'Merci Claire, votre soutien est précieux.', date: 'hier', lu: true },
      { id: 3, auteur: 'Agence Lumière', message: 'Nouveau projet à venir la semaine prochaine !', date: '08:00', lu: false }
    ]
  },
];

export default function MesAgences() {
  const [agences, setAgences] = useState<Agence[]>(mockAgences);
  const [selectedAgence, setSelectedAgence] = useState<Agence | null>(null);
  const [newMessage, setNewMessage] = useState<string>('');
  const [showChat, setShowChat] = useState<boolean>(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const openChat = (agence: Agence) => {
    setSelectedAgence(agence);
    setShowChat(true);
    
    // Marquer les messages non lus comme lus
    const updatedAgences = agences.map(a => {
      if (a.id === agence.id) {
        return {
          ...a,
          messages: a.messages.map(m => ({ ...m, lu: true }))
        };
      }
      return a;
    });
    setAgences(updatedAgences);
  };

  const closeChat = () => {
    setShowChat(false);
    setSelectedAgence(null);
    setNewMessage('');
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedAgence) return;
    
    const updatedAgences = agences.map(a => {
      if (a.id === selectedAgence.id) {
        return {
          ...a,
          messages: [
            ...a.messages,
            {
              id: Date.now(),
              auteur: 'Moi',
              message: newMessage,
              date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              lu: true
            }
          ]
        };
      }
      return a;
    });
    
    setAgences(updatedAgences);
    const updatedSelected = updatedAgences.find(a => a.id === selectedAgence.id);
    if (updatedSelected) {
      setSelectedAgence(updatedSelected);
    }
    setNewMessage('');
  };

  const getUnreadCount = (agence: Agence): number => {
    return agence.messages.filter(m => m.auteur !== 'Moi' && !m.lu).length;
  };

  return (
    <div className="page-agences-premium">
      {/* Header avec gradient */}
      <div className="hero-section-agences">
        <div className="hero-content">
          <div className="hero-icon">
            <Building2 size={32} />
          </div>
          <h1>Mes Agences Partenaires</h1>
          <p className="hero-subtitle">
            {agences.reduce((acc, a) => acc + a.missionsTotal, 0)} missions réalisées • 
            {agences.reduce((acc, a) => acc + a.missionsTerminees, 0)} terminées
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-badge">
            <Award size={16} />
            <span>Note moyenne {((agences.reduce((acc, a) => acc + a.note, 0) / agences.length).toFixed(1))} ★</span>
          </div>
          <div className="stat-badge">
            <TrendingUp size={16} />
            <span>+23% d'activité</span>
          </div>
        </div>
      </div>

      {/* Liste des agences */}
      <div className="agences-grid-premium">
        {agences.map((agence, index) => (
          <div 
            key={agence.id} 
            className={`agence-card-premium ${hoveredCard === agence.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredCard(agence.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="card-glow"></div>
            
            <div className="card-header-premium">
              <div className="logo-container">
                <img src={agence.logo} alt={agence.nom} className="agence-logo-premium" />
                {getUnreadCount(agence) > 0 && (
                  <div className="unread-badge">{getUnreadCount(agence)}</div>
                )}
              </div>
              
              <div className="agence-info-premium">
                <div className="agence-nom-premium">
                  {agence.nom}
                  <div className="agence-note-premium">
                    <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
                    <span>{agence.note}</span>
                  </div>
                </div>
                <div className="agence-contact-premium">{agence.contact}</div>
                <div className="agence-specialite">
                  <span className="specialite-badge">{agence.specialite}</span>
                </div>
              </div>
            </div>

            <div className="card-stats-premium">
              <div className="stat-item">
                <Calendar size={14} />
                <span>Dernière mission</span>
                <strong>{agence.derniereMission}</strong>
              </div>
              <div className="stat-item">
                <Clock size={14} />
                <span>Temps de réponse</span>
                <strong>{agence.tempsReponse}</strong>
              </div>
            </div>

            <div className="mission-progress">
              <div className="progress-label">
                <span>Missions terminées</span>
                <span>{agence.missionsTerminees}/{agence.missionsTotal}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(agence.missionsTerminees / agence.missionsTotal) * 100}%` }}
                />
              </div>
            </div>

            <div className="card-actions-premium">
              <button 
                className="action-btn-premium chat-btn"
                onClick={() => openChat(agence)}
              >
                <MessageCircle size={16} />
                <span>Messagerie</span>
                {getUnreadCount(agence) > 0 && <span className="btn-badge">{getUnreadCount(agence)}</span>}
              </button>
              
              <a href={`tel:${agence.telephone}`} className="action-btn-premium call-btn">
                <Phone size={16} />
                <span>Appeler</span>
              </a>
              
              <a href={`mailto:${agence.email}`} className="action-btn-premium mail-btn">
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de chat premium */}
      {showChat && selectedAgence && (
        <div className="chat-modal-overlay" onClick={closeChat}>
          <div className="chat-modal-premium" onClick={(e) => e.stopPropagation()}>
            <div className="chat-header-premium">
              <div className="chat-header-info">
                <img src={selectedAgence.logo} alt={selectedAgence.nom} className="chat-avatar" />
                <div>
                  <h3>{selectedAgence.nom}</h3>
                  <p>{selectedAgence.contact}</p>
                </div>
              </div>
              <button className="chat-close" onClick={closeChat}>
                <X size={20} />
              </button>
            </div>

            <div className="chat-messages-premium">
              {selectedAgence.messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`message-bubble ${msg.auteur === 'Moi' ? 'message-sent' : 'message-received'}`}
                >
                  <div className="message-text">{msg.message}</div>
                  <div className="message-time">{msg.date}</div>
                </div>
              ))}
            </div>

            <div className="chat-input-premium">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Écrivez votre message..."
                className="chat-input-field"
              />
              <button onClick={sendMessage} className="chat-send-btn" disabled={!newMessage.trim()}>
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer info */}
      <div className="agences-footer-premium">
        <div className="footer-content">
          <Building2 size={16} />
          <span>Réseau de partenaires de confiance</span>
        </div>
      </div>
    </div>
  );
}
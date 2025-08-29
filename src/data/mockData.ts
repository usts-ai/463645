import { Patient, Therapeute, Temoignage, ProgressData, StatCard, SidebarItem, EventData } from '../types';

export const patients: Patient[] = [
  {
    id: 1,
    nom: 'Dubois',
    prenom: 'Marie',
    avatar: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'marie.dubois@example.com',
    dateInscription: '15/03/2024',
    progression: 75,
    temoignages: 3,
    thérapeute: 'Dr. Sophie Martin'
  },
  {
    id: 2,
    nom: 'Laurent',
    prenom: 'Thomas',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'thomas.laurent@example.com',
    dateInscription: '02/04/2024',
    progression: 45,
    temoignages: 1
  },
  {
    id: 3,
    nom: 'Petit',
    prenom: 'Claire',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'claire.petit@example.com',
    dateInscription: '18/02/2024',
    progression: 92,
    temoignages: 5,
    thérapeute: 'Dr. Philippe Blanc'
  },
  {
    id: 4,
    nom: 'Moreau',
    prenom: 'Jean',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'jean.moreau@example.com',
    dateInscription: '05/05/2024',
    progression: 30,
    temoignages: 0
  },
  {
    id: 5,
    nom: 'Girard',
    prenom: 'Isabelle',
    avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'isabelle.girard@example.com',
    dateInscription: '12/01/2024',
    progression: 88,
    temoignages: 4,
    thérapeute: 'Dr. Sophie Martin'
  }
];

export const therapeutes: Therapeute[] = [
  {
    id: 1,
    nom: 'Martin',
    prenom: 'Sophie',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'sophie.martin@example.com',
    specialite: 'Psychothérapie',
    ville: 'Paris',
    patients: 15,
    temoignagesRecus: 12,
    notation: 4.8,
    disponible: true
  },
  {
    id: 2,
    nom: 'Blanc',
    prenom: 'Philippe',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'philippe.blanc@example.com',
    specialite: 'Hypnothérapie',
    ville: 'Lyon',
    patients: 8,
    temoignagesRecus: 6,
    notation: 4.6,
    disponible: true
  },
  {
    id: 3,
    nom: 'Dupont',
    prenom: 'Christine',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'christine.dupont@example.com',
    specialite: 'Thérapie cognitive',
    ville: 'Marseille',
    patients: 11,
    temoignagesRecus: 9,
    notation: 4.5,
    disponible: false
  },
  {
    id: 4,
    nom: 'Leroy',
    prenom: 'Michel',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    email: 'michel.leroy@example.com',
    specialite: 'Art-thérapie',
    ville: 'Bordeaux',
    patients: 6,
    temoignagesRecus: 4,
    notation: 4.2,
    disponible: true
  }
];

export const temoignages: Temoignage[] = [
  {
    id: 1,
    patientNom: 'Marie Dubois',
    patientAvatar: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    therapeuteId: 1,
    date: '10/06/2024',
    contenu: 'Les séances avec Dr. Sophie m'ont véritablement transformée. J'ai retrouvé une sérénité que je croyais perdue depuis des années. Son approche est à la fois professionnelle et profondément humaine.',
    statut: 'Approuvé',
    note: 5
  },
  {
    id: 2,
    patientNom: 'Thomas Laurent',
    patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    therapeuteId: 2,
    date: '05/06/2024',
    contenu: 'L\'hypnothérapie avec Dr. Philippe a été une révélation. En seulement quelques séances, j'ai pu surmonter des blocages qui me limitaient depuis des années. Je recommande vivement.',
    statut: 'En attente',
    note: 4
  },
  {
    id: 3,
    patientNom: 'Claire Petit',
    patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    therapeuteId: 2,
    date: '01/06/2024',
    contenu: 'J\'ai commencé mon parcours thérapeutique avec beaucoup d\'appréhension, mais Dr. Blanc a su créer un espace sécurisant où j\'ai pu avancer à mon rythme. Les résultats sont remarquables.',
    statut: 'Approuvé',
    note: 5
  },
  {
    id: 4,
    patientNom: 'Isabelle Girard',
    patientAvatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80',
    therapeuteId: 1,
    date: '28/05/2024',
    contenu: 'Dr. Sophie a une capacité extraordinaire à vous aider à voir les choses sous un angle différent. Sa thérapie m'a permis de reprendre le contrôle de ma vie et de mes émotions.',
    statut: 'Rejeté',
    note: 3
  }
];

export const progressData: ProgressData[] = [
  { mois: 'Jan', patients: 12, therapeutes: 3 },
  { mois: 'Fév', patients: 19, therapeutes: 3 },
  { mois: 'Mar', patients: 25, therapeutes: 4 },
  { mois: 'Avr', patients: 32, therapeutes: 4 },
  { mois: 'Mai', patients: 40, therapeutes: 4 },
  { mois: 'Juin', patients: 45, therapeutes: 5 },
  { mois: 'Juil', patients: 52, therapeutes: 6 }
];

export const statsCards: StatCard[] = [
  {
    title: 'Patients actifs',
    value: 45,
    icon: 'FaUsers',
    color: 'bg-gradient-to-r from-green-400 to-blue-400',
    increase: 12,
    period: 'depuis le mois dernier'
  },
  {
    title: 'Thérapeutes',
    value: 6,
    icon: 'FaUserMd',
    color: 'bg-gradient-to-r from-purple-400 to-pink-400',
    increase: 2,
    period: 'depuis le mois dernier'
  },
  {
    title: 'Témoignages',
    value: 28,
    icon: 'FaCommentDots',
    color: 'bg-gradient-to-r from-yellow-400 to-orange-400',
    increase: 5,
    period: 'depuis le mois dernier'
  },
  {
    title: 'Satisfaction',
    value: '4.6/5',
    icon: 'FaStar',
    color: 'bg-gradient-to-r from-blue-400 to-indigo-500',
    increase: 0.2,
    period: 'depuis le mois dernier'
  }
];

export const sidebarItems: SidebarItem[] = [
  { id: 'dashboard', icon: 'FaHome', title: 'Tableau de bord', active: true },
  { id: 'patients', icon: 'FaUsers', title: 'Patients', active: false },
  { id: 'therapeutes', icon: 'FaUserMd', title: 'Thérapeutes', active: false },
  { id: 'temoignages', icon: 'FaCommentDots', title: 'Témoignages', active: false },
  { id: 'licences', icon: 'FaIdCard', title: 'Licences', active: false },
  { id: 'ambassades', icon: 'FaStar', title: 'Ambassadeurs', active: false },
  { id: 'evenements', icon: 'FaCalendarAlt', title: 'Événements', active: false },
  { id: 'parametres', icon: 'FaCog', title: 'Paramètres', active: false },
];

export const distributionData: EventData[] = [
  { name: 'Paris', value: 35, color: '#98FF98' },
  { name: 'Lyon', value: 20, color: '#ADD8E6' },
  { name: 'Marseille', value: 15, color: '#F5F5F5' },
  { name: 'Bordeaux', value: 10, color: '#E6E6FA' },
  { name: 'Autres', value: 20, color: '#E3F2FD' },
];

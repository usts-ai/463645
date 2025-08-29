export interface Patient {
  id: number;
  nom: string;
  prenom: string;
  avatar: string;
  email: string;
  dateInscription: string;
  progression: number;
  temoignages: number;
  thérapeute?: string;
}

export interface Therapeute {
  id: number;
  nom: string;
  prenom: string;
  avatar: string;
  email: string;
  specialite: string;
  ville: string;
  patients: number;
  temoignagesRecus: number;
  notation: number;
  disponible: boolean;
}

export interface Temoignage {
  id: number;
  patientNom: string;
  patientAvatar: string;
  therapeuteId: number;
  date: string;
  contenu: string;
  statut: 'En attente' | 'Approuvé' | 'Rejeté';
  note: number;
}

export interface EventData {
  name: string;
  value: number;
  color: string;
}

export interface ProgressData {
  mois: string;
  patients: number;
  therapeutes: number;
}

export interface SidebarItem {
  id: string;
  icon: string;
  title: string;
  active: boolean;
}

export interface StatCard {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  increase?: number;
  period?: string;
}

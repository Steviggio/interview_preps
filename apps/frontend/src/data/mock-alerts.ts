import { AlertEvent } from "@/types/tracking.types";

export const MOCK_ALERTS: AlertEvent[] = [
  {
    id: 'alt-001',
    severity: 'CRITICAL',
    timestamp: Date.now() - 1000 * 60 * 2,
    unitId: 'unit-005',
    callsign: 'Charlie-1',
    type: 'Perte de signal',
    description: 'Connexion interrompue depuis plus de 3 minutes dans le secteur Nord.',
    isRead: false
  },
  {
    id: 'alt-002',
    severity: 'WARNING',
    timestamp: Date.now() - 1000 * 60 * 15,
    unitId: 'unit-004',
    callsign: 'Bravo-1',
    type: 'Batterie faible',
    description: 'Niveau de batterie inférieur à 35%.',
    isRead: true
  },
  {
    id: 'alt-003',
    severity: 'INFO',
    timestamp: Date.now() - 1000 * 60 * 45,
    unitId: 'unit-006',
    callsign: 'Delta-1',
    type: 'Changement de statut',
    description: 'L\'unité est passée en statut EN RETOUR.',
    isRead: true
  },
  {
    id: 'alt-004',
    severity: 'CRITICAL',
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    unitId: 'unit-002',
    callsign: 'Alpha-2',
    type: 'Déviation d\'itinéraire',
    description: 'L\'unité a quitté la zone d\'intervention désignée.',
    isRead: true
  }
];

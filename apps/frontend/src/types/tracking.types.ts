export type OperationalStatus = 'OPERATIONAL' | 'ENGAGED' | 'RETURNING' | 'MAYDAY';

export type ConnectionStatus = 'CONNECTED' | 'STALE' | 'LOST' | 'UNKNOWN';

export type RiskLevel = 'CHEMICAL' | 'STRUCTURAL_COLLAPSE' | 'EXPLOSION' | 'ELECTRICAL' | 'NONE';

export interface Unit {
  id: string;
  callsign: string;
  operationalStatus: OperationalStatus;
  connectionStatus: ConnectionStatus;
  riskLevel: RiskLevel;
  coordinates?: { lat: number, lng: number },
  lastSeenTimestamp: number;
  batteryPercentage: number
  speedKmh: number;
  headingDegrees?: number;
  teamSize?: number;
}

export interface DashboardState {
  units: Unit[];
  isConnected: boolean;
  lastSyncTimestamp: number | null;
}

export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export interface AlertEvent {
  id: string;
  severity: AlertSeverity;
  timestamp: number;
  unitId: string;
  callsign: string;
  type: string;
  description: string;
  isRead: boolean;
}
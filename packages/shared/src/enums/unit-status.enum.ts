/**
 * Delta Suite — Statut opérationnel et de connectivité des unités
 */

export enum OperationalStatus {
  OPERATIONAL = 'OPERATIONAL',
  ENGAGED = 'ENGAGED',
  RETURNING = 'RETURNING',
  MAYDAY = 'MAYDAY',
}


export enum ConnectionStatus {
  CONNECTED = 'CONNECTED',
  STALE = 'STALE',
  LOST = 'LOST',
  UNKNOWN = 'UNKNOWN',
}

export enum RiskLevel {
  CHEMICAL = 'CHEMICAL',
  STRUCTURAL_COLLAPSE = 'STRUCTURAL_COLLAPSE',
  EXPLOSION = 'EXPLOSION',
  ELECTRICAL = 'ELECTRICAL',
  NONE = 'NONE',
}

export enum TransmissionMode {
  REAL_TIME = 'REAL_TIME',
  BUFFERED_BURST = 'BUFFERED_BURST',
}

export enum BatteryStatus {
  OPTIMAL = 'OPTIMAL',
  DISCHARGING = 'DISCHARGING',
  CRITICAL = 'CRITICAL', // Seuil critique atteint (ex: < 15%)
  POWER_SAVING = 'POWER_SAVING', // Le terminal a coupé des capteurs non-essentiels
}
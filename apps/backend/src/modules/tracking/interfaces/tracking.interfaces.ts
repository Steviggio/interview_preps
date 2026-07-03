/**
 * Delta Suite — Interfaces du module Tracking
 * 
 */

import { OperationalStatus, ConnectionStatus, RiskLevel, TransmissionMode, BatteryStatus } from '@delta-suite/shared';

/**
 * Représente un rapport de position envoyé par un terminal terrain.
 * Chaque unité envoie un rapport toutes les 10 secondes (ou dès que possible
 * en cas de réseau dégradé).
 * 
 */
export interface PositionReport {
  unitId: string;
  coordinates: GeoCoordinates;
  riskLevel: RiskLevel;
  operationalStatus: OperationalStatus;
  connectionStatus: ConnectionStatus;
  timestamp: number;
  metadata?: Record<string, unknown>;
  transmissionMetadata: TransmissionMetadata;
  terminalTelemetry: TerminalTelemetry;
}

export interface GeoCoordinates {
  lat: number;
  lng: number;
  alt?: number;
  hdop?: number;
  vdop?: number;
  kinematics: {
    headingDegrees: number;
    speedMetersPerSecond: number;
  }
}

export interface TerminalTelemetry {
  batteryStatus: BatteryStatus;
  batteryPercentage: number;
  estimatedAutonomyMinutes?: number;
}

export interface TransmissionMetadata {
  transmissionMode: TransmissionMode;
  readonly capturedAtIso: string;
  readonly transmittedAtIso: string;
  readonly sequenceNumber: number;
  readonly isGpsTimeSynced: boolean;
}

/**
 * Résultat du stockage d'une position.
 */
export interface PositionStorageResult {
  success: boolean;
  storedAt?: Date;
}

/**
 * Configuration du module de tracking.
 */
export interface TrackingModuleConfig {
  maxStaleSeconds: number;        // Au-delà, la position est considérée obsolète
  heartbeatIntervalMs: number;    // Intervalle de heartbeat attendu
  gpsAccuracyThreshold: number;   // Seuil de précision GPS acceptable (mètres)
}


/**
 * Delta Suite — Contrôleur REST du module Tracking
 * 
 * ⚠️  FICHIER BOILERPLATE — REVUE ARCHITECTURALE REQUISE
 */

import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { TrackingService } from './tracking.service';

@Controller('tracking')
export class TrackingController {

  constructor(private readonly trackingService: TrackingService) {}

  /**
   * Endpoint de réception d'un rapport de position.
   * Appelé par les terminaux terrain via REST (fallback si WebSocket indisponible).
   */
  @Post('position')
  async reportPosition(@Body() body: any) {
    return this.trackingService.processPositionReport(body);
  }

  /**
   * Récupère la dernière position connue d'une unité.
   */
  @Get('position/:unitId')
  async getPosition(@Param('unitId') unitId: string) {
    return this.trackingService.getLastKnownPosition(unitId);
  }

  /**
   * Récupère toutes les positions actives (pour affichage carte).
   */
  @Get('positions/active')
  async getActivePositions() {
    return this.trackingService.getAllActivePositions();
  }
}

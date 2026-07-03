/**
 * Delta Suite — WebSocket Gateway du module Tracking
 * 
 * ⚠️  FICHIER BOILERPLATE — REVUE ARCHITECTURALE REQUISE
 * Gère la communication temps réel avec les terminaux terrain
 * et les postes de commandement (PC).
 */

import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { TrackingService } from './tracking.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server;

  constructor(private readonly trackingService: TrackingService) {}

  handleConnection(client: Socket) {
    console.log(`Client connecté: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client déconnecté: ${client.id}`);
  }

  /**
   * Réception d'un rapport de position via WebSocket.
   * Canal principal pour les terminaux terrain.
   */
  @SubscribeMessage('position:report')
  async handlePositionReport(client: Socket, payload: any) {
    const result = await this.trackingService.processPositionReport(payload);

    // Broadcast à tous les clients (postes de commandement)
    this.server.emit('position:updated', payload);

    return result;
  }
}

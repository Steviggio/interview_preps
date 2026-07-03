import { useState, useEffect, createContext, useContext } from 'react';
import { io, Socket } from 'socket.io-client';
import { Unit } from '@/types/tracking.types';

const SOCKET_URL = 'http://localhost:4000';

interface TrackingState {
  units: Unit[];
  isConnected: boolean;
}

const TrackingContext = createContext<TrackingState | null>(null);

export function TrackingProvider({ children }: {
  children: React.ReactNode
}) {
  const [units, setUnits] = useState<Unit[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const socket: Socket = io(SOCKET_URL);

    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('SYNC_STATE', (initialUnits: Unit[]) => {
      setUnits(initialUnits);
    });

    socket.on('POSITION_UPDATE', (updatedUnit: Unit) => {
      setUnits((prevUnits) =>
        prevUnits.map((unit) =>
          unit.id === updatedUnit.id ? { ...unit, ...updatedUnit } : unit
        )
      );
    });

    socket.on('STATUS_UPDATE', (statusUpdate: Partial<Unit> & { id: string }) => {
      setUnits((prevUnits) =>
        prevUnits.map((unit) =>
          unit.id === statusUpdate.id ? { ...unit, ...statusUpdate } : unit
        )
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  return (
    <TrackingContext.Provider value={{ units, isConnected }}>
      {children}
    </TrackingContext.Provider>
  );


}


export function useTracking() {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error("useTracking must be used within a TrackingProvider")
  }
  return context

}
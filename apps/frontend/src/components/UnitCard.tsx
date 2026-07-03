import { Unit, ConnectionStatus } from "@/types/tracking.types";
import { OperationStatus } from "./OperationalStatus";
import { ConnectionStatusBadge } from "./ConnectionStatusBadge";
import { SignalIcon, BatteryIcon, ClockIcon, SpeedIcon } from "./Icons";

function formatTimeSince(timestamp: number): string {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `il y a ${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `il y a ${minutes}min`;
    const hours = Math.floor(minutes / 60);
    return `il y a ${hours}h`;
}

function getSignalLevel(connectionStatus: ConnectionStatus): number {
    switch (connectionStatus) {
        case "CONNECTED": return 4;
        case "STALE": return 2;
        case "LOST": return 1;
        case "UNKNOWN": return 0;
    }
}

function getSignalColor(connectionStatus: ConnectionStatus): string {
    switch (connectionStatus) {
        case "CONNECTED": return "#22c55e";
        case "STALE": return "#f59e0b";
        case "LOST": return "#ef4444";
        case "UNKNOWN": return "#64748b";
    }
}

function getCardBorderClass(connectionStatus: ConnectionStatus): string {
    switch (connectionStatus) {
        case "LOST": return "border-l-red-500 border-l-2";
        case "STALE": return "border-l-amber-500 border-l-2";
        case "CONNECTED": return "border-l-transparent border-l-2";
        case "UNKNOWN": return "border-l-transparent border-l-2";
    }
}

function getBatteryColorClass(percentage: number): string {
    if (percentage < 20) return "text-red-400";
    if (percentage <= 50) return "text-amber-400";
    return "text-emerald-400";
}

export const UnitCard = ({
    id,
    callsign,
    operationalStatus,
    connectionStatus,
    batteryPercentage,
    lastSeenTimestamp,
    speedKmh,
    teamSize,
}: Unit) => {
    const timeSince = formatTimeSince(lastSeenTimestamp);
    const signalLevel = getSignalLevel(connectionStatus);
    const signalColor = getSignalColor(connectionStatus);
    const borderClass = getCardBorderClass(connectionStatus);
    const batteryColor = getBatteryColorClass(batteryPercentage);

    return (
        <div
            id={id}
            className={`flex flex-col gap-1.5 bg-navy-800/80 rounded-lg border border-gray-700/50 p-3 transition-all duration-200 hover:bg-navy-800 hover:border-gray-600/50 ${borderClass}`}
        >

            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white tracking-wide">{callsign}</h3>
                <SignalIcon level={signalLevel} color={signalColor} className="w-5 h-5" />
            </div>


            <div className="flex items-center gap-2">
                <OperationStatus operationalStatus={operationalStatus} />
                <ConnectionStatusBadge connectionStatus={connectionStatus} />
            </div>


            <div className="flex items-center justify-between text-xs text-gray-400 mt-0.5">
                <div className="flex items-center gap-1.5">
                    <ClockIcon className="w-3.5 h-3.5 text-gray-500" />
                    <span>{timeSince}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <BatteryIcon className={`w-3.5 h-3.5 ${batteryColor}`} />
                    <span className={batteryColor}>{batteryPercentage}%</span>
                </div>
            </div>


            <div className="flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                    <span className="text-gray-500 text-[10px]">👥</span>
                    <span>{teamSize ?? "—"} pers.</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <SpeedIcon className="w-3.5 h-3.5 text-gray-500" />
                    <span>{speedKmh} km/h</span>
                </div>
            </div>
        </div>
    );
};
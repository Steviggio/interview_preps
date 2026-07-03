import type { ConnectionStatus } from "@/types/tracking.types";

interface ConnectionStatusBadgeProps {
    connectionStatus: ConnectionStatus;
}

const CONNECTION_CONFIG: Record<ConnectionStatus, { label: string; className: string }> = {
    CONNECTED: {
        label: "CONNECTÉ",
        className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    },
    STALE: {
        label: "DÉGRADÉ",
        className: "bg-amber-500/15 text-amber-400 border-amber-500/25",
    },
    LOST: {
        label: "PERDU",
        className: "bg-red-500/15 text-red-400 border-red-500/25",
    },
    UNKNOWN: {
        label: "INCONNU",
        className: "bg-gray-500/15 text-gray-400 border-gray-500/25",
    },
};

export function ConnectionStatusBadge({ connectionStatus }: ConnectionStatusBadgeProps) {
    const config = CONNECTION_CONFIG[connectionStatus];

    return (
        <span
            className={`flex items-center w-fit px-2 rounded-xl py-0.5 text-[10px] font-bold uppercase tracking-wider border ${config.className}`}
        >
            {config.label}
        </span>
    );
}

import type { OperationalStatus } from "@/types/tracking.types"

interface OperationStatusProps {
    operationalStatus: OperationalStatus;
}

const STATUS_CONFIG: Record<OperationalStatus, { label: string; className: string }> = {
    OPERATIONAL: {
        label: "OPÉRATIONNEL",
        className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    },
    ENGAGED: {
        label: "ENGAGÉ",
        className: "bg-red-500/20 text-red-400 border-red-500/30",
    },
    RETURNING: {
        label: "EN RETOUR",
        className: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    },
    MAYDAY: {
        label: "MAYDAY",
        className: "bg-red-700/30 text-red-300 border-red-600/50 animate-pulse",
    },
};

export function OperationStatus({ operationalStatus }: OperationStatusProps) {
    const config = STATUS_CONFIG[operationalStatus];

    return (
        <span
            className={`flex items-center w-fit px-2 rounded-xl py-0.5 text-[10px] font-bold uppercase tracking-wider border ${config.className}`}
        >
            {config.label}
        </span>
    );
}
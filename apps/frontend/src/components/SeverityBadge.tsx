import { AlertSeverity } from "@/types/tracking.types";

interface SeverityBadgeProps {
    severity: AlertSeverity
}

const SEVERITY_CONFIG: Record<AlertSeverity, {
    label: string, className: string
}> = {
    CRITICAL: {
        label: "CRITIQUE",
        className: "bg-red-500/20 text-red-400 border-red-500/30"
    },
    WARNING: {
        label: "AVERTISSEMENT",
        className: "bg-amber-500/20 text-amber-400 border-amber-500/30"
    },
    INFO: {
        label: "INFO",
        className: "bg-blue-500/20 text-blue-400 border-blue-500/30"
    }
}

export function SeverityBadge({ severity }: SeverityBadgeProps): React.ReactNode {

    const config = SEVERITY_CONFIG[severity]
    return (
        <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border ${config.className} `} >
            {config.label}
        </span >
    )
}
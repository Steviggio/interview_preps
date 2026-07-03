import { useTracking } from "@/hooks/useTracking";
import { DeltaLogo } from "../components/Icons";

interface TopBarProps {
    isConnected?: boolean;
}

export function TopBar() {

    const { isConnected } = useTracking();
    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
    const timeStr = now.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <header className="flex items-center justify-between h-14 px-4 bg-navy-900 border-b border-gray-700/50">

            <div className="flex items-center gap-3">
                <DeltaLogo className="w-8 h-8" />
                <span className="text-lg font-bold tracking-wide">
                    <span className="text-white">DELTA</span>{" "}
                    <span className="text-gray-400 font-light">SUITE</span>
                </span>
            </div>


            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" : "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]"}`} />
                    <span className="text-sm text-gray-300">{isConnected ? "Connecté" : "Déconnecté"}</span>
                </div>
                <span className="text-sm text-gray-400 font-mono">
                    {dateStr} {timeStr}
                </span>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-sm font-semibold shadow-lg">
                    SC
                </div>
            </div>
        </header>
    );
}

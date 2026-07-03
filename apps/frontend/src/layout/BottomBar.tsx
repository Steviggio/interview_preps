import { Unit } from "@/types/tracking.types";
import { useTracking } from "@/hooks/useTracking";


export function BottomBar() {
    const { units } = useTracking();

    const connected = units.filter((u) => u.connectionStatus === "CONNECTED").length;
    const stale = units.filter((u) => u.connectionStatus === "STALE").length;
    const lost = units.filter((u) => u.connectionStatus === "LOST").length;

    return (
        <footer className="flex items-center h-10 px-4 bg-navy-900 border-t border-gray-700/50 text-xs text-gray-400">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>{connected} unités actives</span>
                </div>
                <span className="text-gray-600">|</span>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span>{stale} signal dégradé</span>
                </div>
                <span className="text-gray-600">|</span>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span>{lost} unité perdue</span>
                </div>
            </div>
        </footer>
    );
}

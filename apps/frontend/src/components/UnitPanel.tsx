import { Unit } from "@/types/tracking.types";
import { UnitCard } from "./UnitCard";
import { useTracking } from "@/hooks/useTracking";

interface UnitPanelProps {
    units: Unit[];
}

export function UnitPanel() {
    const { units } = useTracking();
    return (
        <aside className="w-[30%] min-w-[280px] max-w-[360px] flex flex-col bg-navy-950/50 border-l border-gray-700/50">

            <div className="px-4 py-3 border-b border-gray-700/50">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    Unités terrain
                </h2>
            </div>


            <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
                {units.map((unit) => (
                    <UnitCard key={unit.id} {...unit} />
                ))}
            </div>
        </aside>
    );
}

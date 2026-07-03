import { MapIcon, PeopleIcon, ListIcon, BellIcon, GearIcon } from "../components/Icons";
import { Link } from "@tanstack/react-router";



export function SideBar() {
    const defaultClasses = "w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200 text-gray-500 hover:text-gray-300 hover:bg-white/5"
    const activeClasses = "bg-blue-600/20 text-blue-400 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]"
    return (
        <nav className="flex flex-col items-center w-14 bg-navy-900 border-r border-gray-700/50 py-3">

            <div className="flex flex-col items-center gap-1">
                <Link to="/"
                    className={defaultClasses}
                    activeProps={{ className: activeClasses }}
                >
                    <MapIcon className="w-5 h-5" />
                </Link>
                <button className={defaultClasses}><PeopleIcon className="w-5 h-5" /></button>
                <button className={defaultClasses}><ListIcon className="w-5 h-5" /></button>

                <Link to="/alerts" className={defaultClasses} activeProps={{ className: activeClasses }}><BellIcon className="w-5 h-5" /></Link>
            </div>


            <div className="mt-auto">
                <button
                    title="Paramètres"
                    className={defaultClasses}
                >
                    <GearIcon className="w-5 h-5" />
                </button>
            </div>
        </nav>
    );
}

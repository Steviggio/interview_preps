import { TopBar } from "./TopBar";
import { SideBar } from "./SideBar";
import { BottomBar } from "./BottomBar";
import { MapView } from "../components/MapView";
import { UnitPanel } from "../components/UnitPanel";
import { Outlet } from "@tanstack/react-router";

export function Layout() {


    return (
        <div className="flex flex-col h-screen bg-navy-950 text-white overflow-hidden">

            <TopBar />


            <div className="flex-1 flex min-h-0">

                <SideBar />


                <div className="flex-1 flex min-h-0">
                    <Outlet />
                </div>
            </div>


            <BottomBar />
        </div>
    );
}
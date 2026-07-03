import { Layout } from "./layout/Layout";
import { TrackingProvider } from "./hooks/useTracking";
import { MapView } from "./components/MapView";
import { UnitPanel } from "./components/UnitPanel";
import { AlertsView } from "./components/AlertsView";
import { createRootRoute, createRoute, createRouter, Router, RouterProvider } from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: Layout,
})

function DashboardMap() {
  return (
    <div className="flex-1 flex min-h-0">
      <MapView />
      <UnitPanel />
    </div>)
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: DashboardMap
})

const alertsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "alerts",
  component: AlertsView,
})

const routeTree = rootRoute.addChildren([indexRoute, alertsRoute])

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    route: typeof router,
  }
}

function App() {
  return <>
    <TrackingProvider><RouterProvider router={router} /></TrackingProvider >
  </>
}

export default App;

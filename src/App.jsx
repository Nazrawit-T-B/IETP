import { BrowserRouter, Link, Outlet, Route, Routes } from "react-router";
import Landing from "./components/Landing";
import LiveTelemetry from "./components/LiveTelemetry";
import Nav from "./components/nav";
import Reports from "./components/Reports";
import SpecsThresholds from "./components/SpecsThresholds";

function DashboardLayout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  );
}

function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="font-display text-3xl">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        The page you requested doesn&apos;t exist.
      </p>
      <Link to="/" className="text-sm font-medium text-primary hover:underline">
        Return to overview
      </Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<DashboardLayout />}>
          <Route path="/telemetry" element={<LiveTelemetry />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/specs" element={<SpecsThresholds />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

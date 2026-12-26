import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "./api";
import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";
import { Login } from "./components/Login";
import { SettingsPage } from "./components/settings/SettingsPage";
import { UploadModal } from "./components/UploadModal";
import type { AuthUser, Employee } from "./types";

type View = "dashboard" | "settings";

function viewFromHash(): View {
  return window.location.hash === "#/settings" ? "settings" : "dashboard";
}

export default function App() {
  // undefined = still checking the session, null = signed out.
  const [user, setUser] = useState<AuthUser | null | undefined>(undefined);
  const [view, setView] = useState<View>(viewFromHash);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setEmployees((await api.employees()).employees);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setUser(null);
        return;
      }
      setLoadError("Could not load the dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const startSession = useCallback(
    (signedIn: AuthUser) => {
      setUser(signedIn);
      loadEmployees();
    },
    [loadEmployees],
  );

  useEffect(() => {
    api
      .me()
      .then(({ user }) => startSession(user))
      .catch(() => setUser(null));
  }, [startSession]);

  function navigate(next: View) {
    window.location.hash = next === "settings" ? "#/settings" : "";
    setView(next);
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch {
      // Already signed out on the server; continue to the login screen.
    }
    setUser(null);
    setEmployees([]);
    navigate("dashboard");
  }

  if (user === undefined) {
    return <div className="min-h-screen bg-[#f4f6f8]" />;
  }

  if (!user) {
    return <Login onLogin={startSession} />;
  }

  const isAdmin = user.access === "ADMIN";
  const canUpload = isAdmin || user.access === "UPLOAD";
  const showSettings = isAdmin && view === "settings";

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <Header
        user={user}
        onUpload={canUpload ? () => setUploadOpen(true) : undefined}
        onOpenSettings={isAdmin ? () => navigate("settings") : undefined}
        onGoHome={() => navigate("dashboard")}
        onLogout={handleLogout}
      />

      {showSettings ? (
        <SettingsPage user={user} onBack={() => navigate("dashboard")} />
      ) : (
        <Dashboard
          employees={employees}
          loading={loading}
          loadError={loadError}
          canUpload={canUpload}
          onRetry={loadEmployees}
        />
      )}

      {uploadOpen ? (
        <UploadModal user={user} onClose={() => setUploadOpen(false)} onUploaded={loadEmployees} />
      ) : null}
    </div>
  );
}

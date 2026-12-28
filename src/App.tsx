import { useCallback, useEffect, useState } from "react";
import { api, ApiError, onSessionExpired } from "./api";
import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";
import { HelpDialog } from "./components/HelpDialog";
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
  const [loginMessage, setLoginMessage] = useState("");
  const [view, setView] = useState<View>(viewFromHash);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [popup, setPopup] = useState<"upload" | "help" | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setView(viewFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const endSession = useCallback((message: string) => {
    setLoginMessage(message);
    setUser(null);
    setEmployees([]);
    setPopup(null);
    window.location.hash = "";
  }, []);

  useEffect(() => {
    onSessionExpired(() => endSession("Your session has ended. Please sign in again."));
  }, [endSession]);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setEmployees((await api.employees()).employees);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return;
      setLoadError("Please check your connection and try again.");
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
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch (err) {
      // A 401 means the session had already ended, so signing out is complete.
      if (!(err instanceof ApiError && err.status === 401)) {
        endSession("We could not reach the server to sign you out. Close the browser if this is a shared computer.");
        return;
      }
    }
    endSession("");
  }

  if (user === undefined) return null;
  if (!user) return <Login message={loginMessage} onLogin={startSession} />;

  const isAdmin = user.access === "ADMIN";
  const openUpload = isAdmin || user.access === "UPLOAD" ? () => setPopup("upload") : undefined;

  return (
    <>
      <Header
        user={user}
        onUpload={openUpload}
        onOpenSettings={isAdmin ? () => navigate("settings") : undefined}
        onOpenHelp={() => setPopup("help")}
        onGoHome={() => navigate("dashboard")}
        onLogout={handleLogout}
      />

      {isAdmin && view === "settings" ? (
        <SettingsPage user={user} onBack={() => navigate("dashboard")} />
      ) : (
        <Dashboard
          employees={employees}
          loading={loading}
          loadError={loadError}
          onUpload={openUpload}
          onRetry={loadEmployees}
        />
      )}

      {popup === "upload" ? (
        <UploadModal user={user} onClose={() => setPopup(null)} onUploaded={loadEmployees} />
      ) : null}
      {popup === "help" ? <HelpDialog canUpload={!!openUpload} onClose={() => setPopup(null)} /> : null}
    </>
  );
}

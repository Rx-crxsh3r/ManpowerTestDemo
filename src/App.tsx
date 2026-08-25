import { useState } from "react";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { SEED_DATA } from "./data/seedData";
import type { Employee } from "./types";

const LOGIN_KEY = "cepco_logged_in";
const DATA_KEY = "cepco_employee_data";

function loadLoggedIn(): boolean {
  try {
    return sessionStorage.getItem(LOGIN_KEY) === "true";
  } catch {
    return false;
  }
}

function loadEmployees(): Employee[] {
  try {
    const raw = sessionStorage.getItem(DATA_KEY);
    if (raw) return JSON.parse(raw) as Employee[];
  } catch {
    // fall through to seed data
  }
  return SEED_DATA;
}

function persistEmployees(employees: Employee[]) {
  try {
    sessionStorage.setItem(DATA_KEY, JSON.stringify(employees));
  } catch {
    // sessionStorage unavailable (e.g. private browsing quota) - demo continues in-memory
  }
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(loadLoggedIn);
  const [employees, setEmployees] = useState<Employee[]>(loadEmployees);

  function handleLogin() {
    setLoggedIn(true);
    try {
      sessionStorage.setItem(LOGIN_KEY, "true");
    } catch {
      // ignore
    }
  }

  function handleLogout() {
    setLoggedIn(false);
    try {
      sessionStorage.removeItem(LOGIN_KEY);
    } catch {
      // ignore
    }
  }

  function handleAddRows(rows: Employee[]) {
    setEmployees((prev) => {
      const next = [...prev, ...rows];
      persistEmployees(next);
      return next;
    });
  }

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Dashboard employees={employees} onAddRows={handleAddRows} onLogout={handleLogout} />
  );
}

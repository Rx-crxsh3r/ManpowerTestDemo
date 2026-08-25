import { useState, type FormEvent } from "react";

const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "demo1234";

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setError("");
      onLogin();
    } else {
      setError("Incorrect username or password. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#f4f6f8] to-[#e7ecf1] px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <div className="mb-6 flex flex-col items-center text-center">
            <img
              src="/cepco-logo.jpg"
              alt="CEPCO"
              className="mb-3 h-14 w-14 rounded-xl object-contain shadow-sm ring-1 ring-slate-200"
            />
            <h1 className="text-lg font-semibold text-[#1F2A37]">
              CEPCO Manpower Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to view the workforce dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#1F2A37] outline-none transition focus:border-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]/20"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#1F2A37] outline-none transition focus:border-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]/20"
                placeholder="Enter password"
              />
            </div>

            {error ? (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-[#C0504D]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#1F4E79] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#163a5a] active:scale-[0.99]"
            >
              Sign in
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-400">
            Demo login: admin / demo1234
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">
          Internal pitch mockup &middot; client-side demo only, no backend
          authentication
        </p>
      </div>
    </div>
  );
}

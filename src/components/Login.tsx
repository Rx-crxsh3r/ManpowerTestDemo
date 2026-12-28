import { useState, type FormEvent } from "react";
import { api, errorMessage } from "../api";
import type { AuthUser } from "../types";
import { Dialog } from "./ui/Dialog";
import { Notice } from "./ui/Notice";

interface LoginProps {
  /** Shown above the form, for example after a session ends. */
  message?: string;
  onLogin: (user: AuthUser) => void;
}

export function Login({ message, onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(message ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const { user } = await api.login(email, password);
      onLogin(user);
    } catch (err) {
      setError(errorMessage(err, "Sign in failed. Please try again."));
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-dvh grid-rows-[11rem_1fr] bg-white lg:grid-cols-[1.15fr_1fr] lg:grid-rows-1">
      <div className="relative overflow-hidden bg-brand-deep">
        <img src="/site.jpg" alt="" className="absolute inset-0 size-full object-cover object-[50%_70%]" />
      </div>

      <div className="flex items-start justify-center px-5 py-8 sm:px-10 lg:items-center">
        <div className="w-full max-w-md animate-rise">
          <img src="/cepco-logo.svg" alt="CEPCO" className="h-24 w-auto lg:h-28" />
          <h1 className="mt-6 text-3xl font-semibold text-brand-deep sm:text-4xl">Manpower Dashboard</h1>
          <p className="mt-2 text-lg text-muted">Sign in with your work email.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="email" className="mb-1.5 block font-medium">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
                placeholder="name@cepco-sa.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pr-18"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 rounded-r-lg px-4 font-semibold text-brand-dark hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error ? <Notice kind="error">{error}</Notice> : null}

            <button type="submit" disabled={submitting} className="btn btn-primary min-h-12 w-full text-lg">
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setForgotOpen(true)}
            className="mt-3 min-h-11 font-semibold text-brand-dark underline-offset-4 hover:underline"
          >
            Forgot your password?
          </button>
        </div>
      </div>

      {forgotOpen ? (
        <Dialog
          title="Forgot your password?"
          width="28rem"
          onClose={() => setForgotOpen(false)}
          footer={
            <button type="button" className="btn btn-primary" onClick={() => setForgotOpen(false)}>
              OK
            </button>
          }
        >
          <p>Contact your dashboard administrator. They can reset your password so you can sign in again.</p>
        </Dialog>
      ) : null}
    </main>
  );
}

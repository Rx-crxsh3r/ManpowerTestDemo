import { useState, type FormEvent } from "react";
import { api, ApiError } from "../../api";
import {
  ACCESS_LABELS,
  ACCESS_LEVELS,
  type Access,
  type Department,
  type ManagedUser,
} from "../../types";

interface UserFormModalProps {
  /** Omit to add a new user. */
  user?: ManagedUser;
  departments: Department[];
  onClose: () => void;
  onSaved: () => void;
}

const ACCESS_HELP: Record<Access, string> = {
  ADMIN: "Uploads for any department, sees all data, manages users and logs.",
  UPLOAD: "Uploads and views data for their own department.",
  VIEWONLY: "Views data for their own department.",
};

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#1F2A37] outline-none transition focus:border-[#1F4E79] focus:ring-2 focus:ring-[#1F4E79]/20";

export function UserFormModal({ user, departments, onClose, onSaved }: UserFormModalProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [access, setAccess] = useState<Access>(user?.access ?? "VIEWONLY");
  const [departmentId, setDepartmentId] = useState<string>(
    user?.departmentId != null ? String(user.departmentId) : "",
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const input = {
      name,
      email,
      access,
      departmentId: departmentId === "" ? null : Number(departmentId),
    };
    try {
      if (user) await api.updateUser(user.id, input);
      else await api.createUser(input);
      onSaved();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save the user.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-[#1F2A37]">
            {user ? "Edit user" : "Add user"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            &#10005;
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Department</span>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              required={access !== "ADMIN"}
              className={inputClass}
            >
              <option value="">
                {access === "ADMIN" ? "All departments" : "Select a department"}
              </option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Email ID</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@cepco-sa.com"
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Access</span>
            <select
              value={access}
              onChange={(e) => setAccess(e.target.value as Access)}
              className={inputClass}
            >
              {ACCESS_LEVELS.map((a) => (
                <option key={a} value={a}>
                  {ACCESS_LABELS[a]}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-slate-500">{ACCESS_HELP[access]}</span>
          </label>

          {!user ? (
            <p className="rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-500">
              The new user signs in with the default password. Share it with them directly.
            </p>
          ) : null}

          {error ? (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-[#C0504D]">{error}</p>
          ) : null}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#1F4E79] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5a] disabled:opacity-60"
          >
            {saving ? "Saving\u2026" : user ? "Save changes" : "Add user"}
          </button>
        </div>
      </form>
    </div>
  );
}

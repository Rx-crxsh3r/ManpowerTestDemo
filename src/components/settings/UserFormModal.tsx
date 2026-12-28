import { useId, useState, type FormEvent } from "react";
import { api, errorMessage } from "../../api";
import {
  ACCESS_LABELS,
  ACCESS_LEVELS,
  type Access,
  type Department,
  type ManagedUser,
} from "../../types";
import { Dialog } from "../ui/Dialog";
import { Notice } from "../ui/Notice";

interface UserFormModalProps {
  /** Omit to add a new user. */
  user?: ManagedUser;
  departments: Department[];
  onClose: () => void;
  onSaved: (name: string) => void;
}

const ACCESS_HELP: Record<Access, string> = {
  ADMIN: "Sees and uploads all departments. Manages users.",
  UPLOAD: "Sees and uploads their own department.",
  VIEWONLY: "Sees their own department.",
};

export function UserFormModal({ user, departments, onClose, onSaved }: UserFormModalProps) {
  const formId = useId();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [access, setAccess] = useState<Access>(user?.access ?? "VIEWONLY");
  const [departmentId, setDepartmentId] = useState(user?.departmentId?.toString() ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const input = { name, email, access, departmentId: departmentId ? Number(departmentId) : null };
    try {
      if (user) await api.updateUser(user.id, input);
      else await api.createUser(input);
      onSaved(name.trim());
    } catch (err) {
      setError(errorMessage(err, "Could not save the user. Please try again."));
      setSaving(false);
    }
  }

  return (
    <Dialog
      title={user ? "Edit user" : "Add user"}
      dismissible={!saving}
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} disabled={saving} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" form={formId} disabled={saving} className="btn btn-primary">
            {saving ? "Saving…" : user ? "Save changes" : "Add user"}
          </button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-5">
        {error ? <Notice kind="error">{error}</Notice> : null}

        <label className="block">
          <span className="mb-1.5 block font-medium">Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required className="field" />
        </label>

        <label className="block">
          <span className="mb-1.5 block font-medium">Work email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="name@cepco-sa.com"
            className="field"
          />
        </label>

        <fieldset>
          <legend className="mb-1.5 font-medium">Access</legend>
          <div className="space-y-2">
            {ACCESS_LEVELS.map((level) => (
              <label
                key={level}
                className="flex cursor-pointer gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand-soft"
              >
                <input
                  type="radio"
                  name="access"
                  checked={access === level}
                  onChange={() => setAccess(level)}
                  className="mt-1 size-4 shrink-0 accent-brand"
                />
                <span>
                  <span className="block font-semibold">{ACCESS_LABELS[level]}</span>
                  <span className="block text-muted">{ACCESS_HELP[level]}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-1.5 block font-medium">Department</span>
          <select
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            required={access !== "ADMIN"}
            className="field"
          >
            <option value="">{access === "ADMIN" ? "All departments" : "Select a department"}</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        {!user ? (
          <p className="text-muted">
            The new user signs in with the default password. Please share it with them directly.
          </p>
        ) : null}
      </form>
    </Dialog>
  );
}

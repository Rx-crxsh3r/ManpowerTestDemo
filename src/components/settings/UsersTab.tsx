import { useEffect, useState } from "react";
import { api, ApiError } from "../../api";
import { ACCESS_LABELS, type Access, type AuthUser, type Department, type ManagedUser } from "../../types";
import { UserFormModal } from "./UserFormModal";

const ACCESS_BADGE: Record<Access, string> = {
  ADMIN: "bg-[#1F4E79]/10 text-[#1F4E79]",
  UPLOAD: "bg-[#F79646]/15 text-[#9a4f12]",
  VIEWONLY: "bg-slate-100 text-slate-600",
};

export function UsersTab({ currentUser }: { currentUser: AuthUser }) {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [editing, setEditing] = useState<ManagedUser | "new" | null>(null);

  const [reloadKey, setReloadKey] = useState(0);
  const reload = () => setReloadKey((k) => k + 1);

  useEffect(() => {
    Promise.all([api.users(), api.departments()])
      .then(([u, d]) => {
        setUsers(u.users);
        setDepartments(d.departments);
      })
      .catch((err) =>
        setMessage({ kind: "error", text: err instanceof ApiError ? err.message : "Could not load users." }),
      )
      .finally(() => setLoading(false));
  }, [reloadKey]);

  async function runAction(action: () => Promise<unknown>, success: string) {
    setMessage(null);
    try {
      await action();
      setMessage({ kind: "ok", text: success });
      reload();
    } catch (err) {
      setMessage({ kind: "error", text: err instanceof ApiError ? err.message : "Something went wrong." });
    }
  }

  function handleDelete(user: ManagedUser) {
    if (!window.confirm(`Delete ${user.name} (${user.email})? They will no longer be able to sign in.`)) return;
    runAction(() => api.deleteUser(user.id), `${user.name} was deleted.`);
  }

  function handleResetPassword(user: ManagedUser) {
    if (!window.confirm(`Reset the password for ${user.name} to the default password?`)) return;
    runAction(() => api.resetPassword(user.id), `${user.name}'s password was reset to the default.`);
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-500">
          {users.length} user{users.length === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="rounded-lg bg-[#1F4E79] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5a]"
        >
          + Add user
        </button>
      </div>

      {message ? (
        <p
          className={`mb-3 rounded-md px-3 py-2 text-sm ${
            message.kind === "ok" ? "bg-green-50 text-[#5c7a2c]" : "bg-red-50 text-[#C0504D]"
          }`}
        >
          {message.text}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-4 py-2.5 font-medium">Department</th>
              <th className="px-4 py-2.5 font-medium">Name</th>
              <th className="px-4 py-2.5 font-medium">Email ID</th>
              <th className="px-4 py-2.5 font-medium">Access</th>
              <th className="px-4 py-2.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  Loading&hellip;
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-4 py-2.5 text-slate-600">{u.departmentName ?? "All departments"}</td>
                  <td className="px-4 py-2.5 font-medium text-[#1F2A37]">
                    {u.name}
                    {u.id === currentUser.id ? (
                      <span className="ml-1.5 text-xs font-normal text-slate-400">(you)</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{u.email}</td>
                  <td className="px-4 py-2.5">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${ACCESS_BADGE[u.access]}`}>
                      {ACCESS_LABELS[u.access]}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setEditing(u)}
                      className="rounded px-2 py-1 text-xs font-medium text-[#1F4E79] hover:bg-[#1F4E79]/5"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResetPassword(u)}
                      className="rounded px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100"
                    >
                      Reset password
                    </button>
                    {u.id !== currentUser.id ? (
                      <button
                        type="button"
                        onClick={() => handleDelete(u)}
                        className="rounded px-2 py-1 text-xs font-medium text-[#C0504D] hover:bg-red-50"
                      >
                        Delete
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editing ? (
        <UserFormModal
          user={editing === "new" ? undefined : editing}
          departments={departments}
          onClose={() => setEditing(null)}
          onSaved={() => {
            const wasNew = editing === "new";
            setEditing(null);
            setMessage({ kind: "ok", text: wasNew ? "User added." : "User updated." });
            reload();
          }}
        />
      ) : null}
    </div>
  );
}

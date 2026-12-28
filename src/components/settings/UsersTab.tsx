import { useCallback, useState } from "react";
import { api } from "../../api";
import { useLoad } from "../../hooks/useLoad";
import { ACCESS_LABELS, type AuthUser, type ManagedUser } from "../../types";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { PlusIcon } from "../ui/Icons";
import { Toast } from "../ui/Toast";
import { DataTable } from "./DataTable";
import { UserFormModal } from "./UserFormModal";

type Popup = { kind: "add" } | { kind: "edit" | "reset" | "delete"; user: ManagedUser };

const loadUsers = async () => {
  const [{ users }, { departments }] = await Promise.all([api.users(), api.departments()]);
  return { users, departments };
};

const linkClass = "min-h-11 font-semibold underline-offset-4 hover:underline";

export function UsersTab({ currentUser }: { currentUser: AuthUser }) {
  const { data, error, reload } = useLoad(loadUsers);
  const [search, setSearch] = useState("");
  const [popup, setPopup] = useState<Popup | null>(null);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);
  const closePopup = () => setPopup(null);

  const term = search.trim().toLowerCase();
  const users = data?.users.filter((u) =>
    [u.name, u.email, u.departmentName ?? "All departments"].some((v) => v.toLowerCase().includes(term)),
  );

  function finish(message: string) {
    setPopup(null);
    setToast(message);
    reload();
  }

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search users"
          placeholder="Search by name, email or department"
          className="field sm:max-w-sm"
        />
        <button type="button" onClick={() => setPopup({ kind: "add" })} disabled={!data} className="btn btn-primary">
          <PlusIcon />
          Add user
        </button>
      </div>

      <DataTable
        headers={["Name", "Department", "Access", "Actions"]}
        loading={!users}
        error={error}
        empty={users?.length === 0 ? "No users found." : null}
      >
        {users?.map((u) => (
          <tr key={u.id}>
            <td>
              <span className="block font-semibold">
                {u.name}
                {u.id === currentUser.id ? <span className="font-normal text-muted"> (you)</span> : null}
              </span>
              <span className="block text-muted">{u.email}</span>
            </td>
            <td data-label="Department">{u.departmentName ?? "All departments"}</td>
            <td data-label="Access">{ACCESS_LABELS[u.access]}</td>
            <td>
              <div className="flex flex-wrap gap-x-6">
                <button
                  type="button"
                  aria-label={`Edit ${u.name}`}
                  onClick={() => setPopup({ kind: "edit", user: u })}
                  className={`${linkClass} text-brand-dark`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  aria-label={`Reset password for ${u.name}`}
                  onClick={() => setPopup({ kind: "reset", user: u })}
                  className={`${linkClass} text-brand-dark`}
                >
                  Reset password
                </button>
                {u.id !== currentUser.id ? (
                  <button
                    type="button"
                    aria-label={`Delete ${u.name}`}
                    onClick={() => setPopup({ kind: "delete", user: u })}
                    className={`${linkClass} text-danger`}
                  >
                    Delete
                  </button>
                ) : null}
              </div>
            </td>
          </tr>
        ))}
      </DataTable>

      {data && (popup?.kind === "add" || popup?.kind === "edit") ? (
        <UserFormModal
          user={popup.kind === "edit" ? popup.user : undefined}
          departments={data.departments}
          onClose={closePopup}
          onSaved={(name) => finish(popup.kind === "edit" ? `${name} was updated.` : `${name} was added.`)}
        />
      ) : null}

      {popup?.kind === "reset" ? (
        <ConfirmDialog
          title="Reset password?"
          confirmLabel="Reset password"
          onClose={closePopup}
          onConfirm={async () => {
            await api.resetPassword(popup.user.id);
            finish(`${popup.user.name}'s password was reset.`);
          }}
        >
          <strong className="font-semibold">{popup.user.name}</strong> will need to sign in with the default
          password. Please share it with them directly.
        </ConfirmDialog>
      ) : null}

      {popup?.kind === "delete" ? (
        <ConfirmDialog
          title="Delete user?"
          confirmLabel="Delete user"
          danger
          onClose={closePopup}
          onConfirm={async () => {
            await api.deleteUser(popup.user.id);
            finish(`${popup.user.name} was deleted.`);
          }}
        >
          <strong className="font-semibold">{popup.user.name}</strong> ({popup.user.email}) will no longer be able
          to sign in. Files they uploaded are kept.
        </ConfirmDialog>
      ) : null}

      {toast ? <Toast message={toast} onClose={closeToast} /> : null}
    </>
  );
}

import type {
  ActivityEntry,
  AuthUser,
  Department,
  Employee,
  ManagedUser,
  UploadLog,
  UploadResult,
  UserInput,
} from "./types";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

export function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

let sessionExpiredHandler = () => {};

/** Called when any request outside sign-in finds the session has ended. */
export function onSessionExpired(handler: () => void) {
  sessionExpiredHandler = handler;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  let res: Response;
  try {
    res = await fetch(`/api${path}`, { ...init, headers, credentials: "same-origin" });
  } catch {
    throw new ApiError(0, "Could not reach the server.", null);
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && !path.startsWith("/auth/")) sessionExpiredHandler();
    const message =
      (body && typeof body === "object" && "error" in body && String(body.error)) ||
      `Request failed (${res.status}).`;
    throw new ApiError(res.status, message, body);
  }
  return body as T;
}

const json = (data: unknown) => JSON.stringify(data);

export const api = {
  me: () => request<{ user: AuthUser }>("/auth/me"),
  login: (email: string, password: string) =>
    request<{ user: AuthUser }>("/auth/login", { method: "POST", body: json({ email, password }) }),
  logout: () => request<{ ok: true }>("/auth/logout", { method: "POST" }),

  employees: () => request<{ employees: Employee[] }>("/employees"),
  departments: () => request<{ departments: Department[] }>("/departments"),

  templateUrl: "/api/uploads/template",

  /** Resolves for both accepted and rejected files; throws only on other failures. */
  async upload(file: File): Promise<UploadResult> {
    const form = new FormData();
    form.append("file", file);
    try {
      return await request<UploadResult>("/uploads", { method: "POST", body: form });
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) return err.body as UploadResult;
      throw err;
    }
  },

  users: () => request<{ users: ManagedUser[] }>("/users"),
  createUser: (input: UserInput) =>
    request<{ id: number }>("/users", { method: "POST", body: json(input) }),
  updateUser: (id: number, input: UserInput) =>
    request<{ ok: true }>(`/users/${id}`, { method: "PUT", body: json(input) }),
  deleteUser: (id: number) => request<{ ok: true }>(`/users/${id}`, { method: "DELETE" }),
  resetPassword: (id: number) =>
    request<{ ok: true }>(`/users/${id}/reset-password`, { method: "POST" }),

  uploadLogs: () => request<{ uploads: UploadLog[] }>("/logs/uploads"),
  uploadFileUrl: (id: number) => `/api/logs/uploads/${id}/file`,
  activity: () => request<{ activity: ActivityEntry[] }>("/logs/activity"),
};

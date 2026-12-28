export type ProjectStatus = "Active" | "Not Active";

export type ProjectPhase =
  | "Design"
  | "Construction"
  | "Testing and Commissioning"
  | "Closure";

export type Grade = 5 | 6 | 7;

export type YesNo = "Yes" | "No";

export interface Employee {
  employeeName: string;
  employeeNumber: string;
  location: string;
  mobileNumber: string;
  emailAddress: string;
  projectStatus: ProjectStatus;
  projectPhase: ProjectPhase;
  nationality: string;
  c1c2c5Holder: YesNo;
  grade: Grade;
  basicSalary: number;
  mobileAllowance: number;
  carAllowance: number;
  department: string;
  contractType: string;
}

export interface FilterState {
  location: string;
  nationality: string;
  projectStatus: string;
  projectPhase: string;
  department: string;
  grade: string;
}

export type FilterKey = keyof FilterState;

export const DEFAULT_FILTERS: FilterState = {
  location: "All",
  nationality: "All",
  projectStatus: "All",
  projectPhase: "All",
  department: "All",
  grade: "All",
};

export interface RowError {
  line: number;
  reason: string;
}

export type Access = "ADMIN" | "UPLOAD" | "VIEWONLY";

export const ACCESS_LEVELS: Access[] = ["ADMIN", "UPLOAD", "VIEWONLY"];

export const ACCESS_LABELS: Record<Access, string> = {
  ADMIN: "Admin",
  UPLOAD: "Upload",
  VIEWONLY: "View only",
};

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  access: Access;
  departmentId: number | null;
  /** null for admins, who see all departments. */
  departmentName: string | null;
}

export interface Department {
  id: number;
  name: string;
}

export interface ManagedUser extends AuthUser {
  createdAt: string;
  updatedAt: string;
}

export interface UserInput {
  name: string;
  email: string;
  access: Access;
  departmentId: number | null;
}

export type UploadResult =
  | {
      status: "ACCEPTED";
      uploadId: number;
      fileName: string;
      rowsProcessed: number;
      correctedCount: number;
    }
  | {
      status: "REJECTED";
      uploadId: number;
      fileName: string;
      /** File-level problem, e.g. missing columns. */
      fileError: string | null;
      rowsProcessed: 0;
      validRows: number;
      rejected: RowError[];
    };

export interface UploadLog {
  id: number;
  uploadedByName: string;
  uploadedByEmail: string;
  departmentName: string | null;
  fileName: string;
  fileSize: number;
  status: "ACCEPTED" | "REJECTED";
  rowsProcessed: number;
  errors: RowError[];
  uploadedAt: string;
}

export interface ActivityEntry {
  id: number;
  userEmail: string | null;
  action: string;
  details: Record<string, unknown>;
  createdAt: string;
}

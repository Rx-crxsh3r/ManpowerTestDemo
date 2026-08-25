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

export const EMPLOYEE_COLUMNS = [
  "Employee Name",
  "Employee #",
  "Location",
  "Mobile Number",
  "Email Address",
  "Project Status",
  "Project Phase",
  "Nationality",
  "C1/C2/C5 Holder",
  "Grade",
  "Basic Salary",
  "Mobile Allowance",
  "Car Allowance",
  "Department",
  "Contract Type",
] as const;

export interface FilterState {
  location: string;
  nationality: string;
  projectStatus: string;
  projectPhase: string;
  department: string;
}

export const DEFAULT_FILTERS: FilterState = {
  location: "All",
  nationality: "All",
  projectStatus: "All",
  projectPhase: "All",
  department: "All",
};

export interface RowError {
  line: number;
  reason: string;
}

export interface ValidationResult {
  accepted: Employee[];
  rejected: RowError[];
  correctedCount: number;
}

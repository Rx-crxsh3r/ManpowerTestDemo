import type {
  Employee,
  Grade,
  ProjectPhase,
  ProjectStatus,
  RowError,
  ValidationResult,
  YesNo,
} from "../types";
import { closestMatch } from "./levenshtein";
import type { ParsedSheet } from "./parseFile";

const PROJECT_STATUS_OPTIONS: ProjectStatus[] = ["Active", "Not Active"];
const PROJECT_PHASE_OPTIONS: ProjectPhase[] = [
  "Design",
  "Construction",
  "Testing and Commissioning",
  "Closure",
];
const YES_NO_OPTIONS: YesNo[] = ["Yes", "No"];
const VALID_GRADES: Grade[] = [5, 6, 7];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Fuzzy-matching tolerance scales with the value's length: short fields like
// "Yes"/"No" need to be nearly exact, longer phrases tolerate more typos.
function toleranceFor(value: string): number {
  return Math.max(1, Math.floor(value.trim().length / 4));
}

interface FieldMapping {
  key: keyof Employee;
  aliases: string[];
}

const FIELD_MAPPINGS: FieldMapping[] = [
  { key: "employeeName", aliases: ["employee name", "name"] },
  { key: "employeeNumber", aliases: ["employee #", "employee number", "employee no", "emp #", "employee id"] },
  { key: "location", aliases: ["location", "site", "project location"] },
  { key: "mobileNumber", aliases: ["mobile number", "mobile", "phone number", "phone"] },
  { key: "emailAddress", aliases: ["email address", "email"] },
  { key: "projectStatus", aliases: ["project status", "status"] },
  { key: "projectPhase", aliases: ["project phase", "phase"] },
  { key: "nationality", aliases: ["nationality"] },
  { key: "c1c2c5Holder", aliases: ["c1/c2/c5 holder", "c1 c2 c5 holder", "c1c2c5 holder", "c1/c2/c5"] },
  { key: "grade", aliases: ["grade"] },
  { key: "basicSalary", aliases: ["basic salary", "salary"] },
  { key: "mobileAllowance", aliases: ["mobile allowance"] },
  { key: "carAllowance", aliases: ["car allowance"] },
  { key: "department", aliases: ["department", "dept"] },
  { key: "contractType", aliases: ["contract type", "contract"] },
];

function normalizeHeader(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function buildColumnIndex(header: string[]): Partial<Record<keyof Employee, number>> {
  const normalizedHeader = header.map(normalizeHeader);
  const index: Partial<Record<keyof Employee, number>> = {};

  for (const mapping of FIELD_MAPPINGS) {
    const normalizedAliases = mapping.aliases.map(normalizeHeader);
    const foundAt = normalizedHeader.findIndex((h) => normalizedAliases.includes(h));
    if (foundAt !== -1) {
      index[mapping.key] = foundAt;
    }
  }

  return index;
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/[,\s]/g, "").replace(/^SAR/i, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

/**
 * Validates and normalizes one parsed row. Categorical fields that are
 * "close enough" to a valid option (whitespace, casing, small typos) are
 * auto-corrected and accepted rather than rejected outright.
 */
function validateRow(
  cells: string[],
  columnIndex: Partial<Record<keyof Employee, number>>,
  line: number,
): { employee: Employee; corrected: boolean } | { error: RowError } {
  const get = (key: keyof Employee): string => {
    const idx = columnIndex[key];
    if (idx === undefined || idx >= cells.length) return "";
    return (cells[idx] ?? "").trim();
  };

  let corrected = false;
  const problems: string[] = [];

  // Required, non-blank text fields
  const employeeName = get("employeeName");
  if (!employeeName) problems.push("Employee Name is missing");

  const employeeNumber = get("employeeNumber");
  if (!employeeNumber) problems.push("Employee # is missing");

  const location = get("location");
  if (!location) problems.push("Location is missing");

  const department = get("department");
  if (!department) problems.push("Department is missing");

  // Numeric fields
  const basicSalaryRaw = get("basicSalary");
  const basicSalary = parseNumber(basicSalaryRaw);
  if (basicSalaryRaw === "") problems.push("Basic Salary is missing");
  else if (basicSalary === null || basicSalary < 0)
    problems.push(`Basic Salary '${basicSalaryRaw}' is not a valid non-negative number`);

  const mobileAllowanceRaw = get("mobileAllowance");
  const mobileAllowance = parseNumber(mobileAllowanceRaw);
  if (mobileAllowanceRaw === "") problems.push("Mobile Allowance is missing");
  else if (mobileAllowance === null || mobileAllowance < 0)
    problems.push(`Mobile Allowance '${mobileAllowanceRaw}' is not a valid non-negative number`);

  const carAllowanceRaw = get("carAllowance");
  const carAllowance = parseNumber(carAllowanceRaw);
  if (carAllowanceRaw === "") problems.push("Car Allowance is missing");
  else if (carAllowance === null || carAllowance < 0)
    problems.push(`Car Allowance '${carAllowanceRaw}' is not a valid non-negative number`);

  // Project Status - exact match, else fuzzy auto-correct
  const projectStatusRaw = get("projectStatus");
  let projectStatus: ProjectStatus | null = null;
  if (!projectStatusRaw) {
    problems.push("Project Status is missing");
  } else {
    const exact = PROJECT_STATUS_OPTIONS.find(
      (opt) => opt.toLowerCase() === projectStatusRaw.toLowerCase(),
    );
    if (exact) {
      projectStatus = exact;
      if (exact !== projectStatusRaw) corrected = true;
    } else {
      const best = closestMatch(projectStatusRaw, PROJECT_STATUS_OPTIONS);
      if (best && best.distance <= toleranceFor(best.match)) {
        projectStatus = best.match as ProjectStatus;
        corrected = true;
      } else {
        problems.push(`Project Status '${projectStatusRaw}' is not a recognized value`);
      }
    }
  }

  // Project Phase - exact match, else fuzzy auto-correct
  const projectPhaseRaw = get("projectPhase");
  let projectPhase: ProjectPhase | null = null;
  if (!projectPhaseRaw) {
    problems.push("Project Phase is missing");
  } else {
    const exact = PROJECT_PHASE_OPTIONS.find(
      (opt) => opt.toLowerCase() === projectPhaseRaw.toLowerCase(),
    );
    if (exact) {
      projectPhase = exact;
      if (exact !== projectPhaseRaw) corrected = true;
    } else {
      const best = closestMatch(projectPhaseRaw, PROJECT_PHASE_OPTIONS);
      if (best && best.distance <= toleranceFor(best.match)) {
        projectPhase = best.match as ProjectPhase;
        corrected = true;
      } else {
        problems.push(`Project Phase '${projectPhaseRaw}' is not a recognized value`);
      }
    }
  }

  // Grade - must resolve to 5, 6, or 7
  const gradeRaw = get("grade");
  let grade: Grade | null = null;
  if (!gradeRaw) {
    problems.push("Grade is missing");
  } else {
    const digitsMatch = gradeRaw.match(/\d+/);
    const parsedGrade = digitsMatch ? Number(digitsMatch[0]) : NaN;
    if (VALID_GRADES.includes(parsedGrade as Grade)) {
      grade = parsedGrade as Grade;
      if (String(parsedGrade) !== gradeRaw) corrected = true;
    } else {
      problems.push(`Grade '${gradeRaw}' is not one of 5, 6, or 7`);
    }
  }

  // C1/C2/C5 Holder - exact match, else fuzzy auto-correct
  const c1c2c5Raw = get("c1c2c5Holder");
  let c1c2c5Holder: YesNo | null = null;
  if (!c1c2c5Raw) {
    problems.push("C1/C2/C5 Holder is missing");
  } else {
    const exact = YES_NO_OPTIONS.find((opt) => opt.toLowerCase() === c1c2c5Raw.toLowerCase());
    if (exact) {
      c1c2c5Holder = exact;
      if (exact !== c1c2c5Raw) corrected = true;
    } else {
      const best = closestMatch(c1c2c5Raw, YES_NO_OPTIONS);
      if (best && best.distance <= toleranceFor(best.match)) {
        c1c2c5Holder = best.match as YesNo;
        corrected = true;
      } else {
        problems.push(`C1/C2/C5 Holder '${c1c2c5Raw}' is not a recognized value`);
      }
    }
  }

  // Email Address
  const emailRaw = get("emailAddress");
  if (!emailRaw) {
    problems.push("Email Address is missing");
  } else if (!EMAIL_PATTERN.test(emailRaw)) {
    problems.push(`Email Address '${emailRaw}' is not a valid email`);
  }

  const nationality = get("nationality");
  const mobileNumber = get("mobileNumber");
  const contractType = get("contractType");

  if (problems.length > 0) {
    return { error: { line, reason: problems.join("; ") } };
  }

  return {
    employee: {
      employeeName,
      employeeNumber,
      location,
      mobileNumber,
      emailAddress: emailRaw,
      projectStatus: projectStatus as ProjectStatus,
      projectPhase: projectPhase as ProjectPhase,
      nationality,
      c1c2c5Holder: c1c2c5Holder as YesNo,
      grade: grade as Grade,
      basicSalary: basicSalary as number,
      mobileAllowance: mobileAllowance as number,
      carAllowance: carAllowance as number,
      department,
      contractType,
    },
    corrected,
  };
}

export function validateSheet(sheet: ParsedSheet): ValidationResult {
  const columnIndex = buildColumnIndex(sheet.header);
  const accepted: Employee[] = [];
  const rejected: RowError[] = [];
  let correctedCount = 0;

  sheet.rows.forEach((cells, rowOffset) => {
    const line = rowOffset + 2; // header is line 1
    const isBlankRow = cells.every((cell) => cell.trim() === "");
    if (isBlankRow) return;

    const result = validateRow(cells, columnIndex, line);
    if ("error" in result) {
      rejected.push(result.error);
    } else {
      accepted.push(result.employee);
      if (result.corrected) correctedCount += 1;
    }
  });

  return { accepted, rejected, correctedCount };
}

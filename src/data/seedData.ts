import type { Employee, Grade, ProjectPhase, ProjectStatus, YesNo } from "../types";

interface RawRow {
  name: string;
  nationality: string;
  location: string;
  department: string;
  phase: ProjectPhase;
  status: ProjectStatus;
  grade: Grade;
  c1c2c5: YesNo;
  contractType: string;
  basicSalary: number;
  mobileAllowance: number;
  carAllowance: number;
  mobileLine: string;
}

const RAW_ROWS: RawRow[] = [
  { name: "Abdullah Al-Otaibi", nationality: "Saudi", location: "Riyadh", department: "Project Controls", phase: "Construction", status: "Active", grade: 7, c1c2c5: "Yes", contractType: "Direct Hire", basicSalary: 18500, mobileAllowance: 400, carAllowance: 2200, mobileLine: "501234501" },
  { name: "Mohammed Al-Ghamdi", nationality: "Saudi", location: "Jeddah", department: "HSSE", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Direct Hire", basicSalary: 10200, mobileAllowance: 300, carAllowance: 1200, mobileLine: "502345612" },
  { name: "Faisal Al-Qahtani", nationality: "Saudi", location: "Dammam", department: "QAQC", phase: "Testing and Commissioning", status: "Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 9800, mobileAllowance: 300, carAllowance: 1000, mobileLine: "503456723" },
  { name: "Khalid Al-Harbi", nationality: "Saudi", location: "Makkah", department: "Business Process", phase: "Design", status: "Active", grade: 7, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 16800, mobileAllowance: 400, carAllowance: 2000, mobileLine: "504567834" },
  { name: "Saad Al-Dosari", nationality: "Saudi", location: "Riyadh", department: "Digital Transformation", phase: "Design", status: "Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 11500, mobileAllowance: 350, carAllowance: 1300, mobileLine: "505678945" },
  { name: "Turki Al-Mutairi", nationality: "Saudi", location: "Dammam", department: "HSSE", phase: "Construction", status: "Not Active", grade: 5, c1c2c5: "Yes", contractType: "Fixed-Term Contract", basicSalary: 6200, mobileAllowance: 200, carAllowance: 0, mobileLine: "506789056" },
  { name: "Nasser Al-Shehri", nationality: "Saudi", location: "Jeddah", department: "Engineering", phase: "Construction", status: "Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 10900, mobileAllowance: 300, carAllowance: 1200, mobileLine: "507890167" },
  { name: "Bandar Al-Zahrani", nationality: "Saudi", location: "Makkah", department: "Procurement", phase: "Closure", status: "Not Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 9700, mobileAllowance: 300, carAllowance: 900, mobileLine: "508901278" },
  { name: "Fahad Al-Amri", nationality: "Saudi", location: "Riyadh", department: "QAQC", phase: "Construction", status: "Active", grade: 7, c1c2c5: "Yes", contractType: "Direct Hire", basicSalary: 17200, mobileAllowance: 400, carAllowance: 2100, mobileLine: "509012389" },
  { name: "Sultan Al-Rashidi", nationality: "Saudi", location: "Dammam", department: "HR & Admin", phase: "Design", status: "Active", grade: 5, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 6800, mobileAllowance: 250, carAllowance: 400, mobileLine: "500123490" },

  { name: "Rajesh Kumar", nationality: "Indian", location: "Jeddah", department: "Engineering", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8600, mobileAllowance: 250, carAllowance: 600, mobileLine: "551122334" },
  { name: "Suresh Menon", nationality: "Indian", location: "Dammam", department: "QAQC", phase: "Testing and Commissioning", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8900, mobileAllowance: 250, carAllowance: 600, mobileLine: "552233445" },
  { name: "Anil Sharma", nationality: "Indian", location: "Riyadh", department: "Project Controls", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5400, mobileAllowance: 200, carAllowance: 0, mobileLine: "553344556" },
  { name: "Vijay Nair", nationality: "Indian", location: "Jeddah", department: "Procurement", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5100, mobileAllowance: 200, carAllowance: 0, mobileLine: "554455667" },
  { name: "Ramesh Iyer", nationality: "Indian", location: "Makkah", department: "HSSE", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8300, mobileAllowance: 250, carAllowance: 600, mobileLine: "555566778" },
  { name: "Prakash Reddy", nationality: "Indian", location: "Dammam", department: "Digital Transformation", phase: "Design", status: "Active", grade: 7, c1c2c5: "No", contractType: "Secondment", basicSalary: 15400, mobileAllowance: 400, carAllowance: 1800, mobileLine: "556677889" },
  { name: "Arun Pillai", nationality: "Indian", location: "Riyadh", department: "Engineering", phase: "Closure", status: "Not Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 4900, mobileAllowance: 200, carAllowance: 0, mobileLine: "557788990" },
  { name: "Sanjay Verma", nationality: "Indian", location: "Jeddah", department: "QAQC", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5300, mobileAllowance: 200, carAllowance: 0, mobileLine: "558899001" },
  { name: "Deepak Joshi", nationality: "Indian", location: "Makkah", department: "Business Process", phase: "Design", status: "Active", grade: 6, c1c2c5: "No", contractType: "Secondment", basicSalary: 9200, mobileAllowance: 300, carAllowance: 700, mobileLine: "559900112" },
  { name: "Manoj Pillai", nationality: "Indian", location: "Dammam", department: "HR & Admin", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5000, mobileAllowance: 200, carAllowance: 0, mobileLine: "550011223" },

  { name: "Imran Khan", nationality: "Pakistani", location: "Riyadh", department: "HSSE", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8100, mobileAllowance: 250, carAllowance: 600, mobileLine: "561122334" },
  { name: "Tariq Mahmood", nationality: "Pakistani", location: "Jeddah", department: "QAQC", phase: "Testing and Commissioning", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5200, mobileAllowance: 200, carAllowance: 0, mobileLine: "562233445" },
  { name: "Asif Raza", nationality: "Pakistani", location: "Dammam", department: "Engineering", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8700, mobileAllowance: 250, carAllowance: 600, mobileLine: "563344556" },
  { name: "Waseem Akhtar", nationality: "Pakistani", location: "Makkah", department: "Procurement", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5000, mobileAllowance: 200, carAllowance: 0, mobileLine: "564455667" },
  { name: "Naveed Ahmed", nationality: "Pakistani", location: "Riyadh", department: "Project Controls", phase: "Design", status: "Active", grade: 6, c1c2c5: "No", contractType: "Secondment", basicSalary: 9000, mobileAllowance: 300, carAllowance: 700, mobileLine: "565566778" },
  { name: "Shahid Iqbal", nationality: "Pakistani", location: "Jeddah", department: "HSSE", phase: "Closure", status: "Not Active", grade: 5, c1c2c5: "Yes", contractType: "Fixed-Term Contract", basicSalary: 4800, mobileAllowance: 200, carAllowance: 0, mobileLine: "566677889" },
  { name: "Kamran Malik", nationality: "Pakistani", location: "Dammam", department: "Digital Transformation", phase: "Design", status: "Active", grade: 6, c1c2c5: "No", contractType: "Secondment", basicSalary: 9400, mobileAllowance: 300, carAllowance: 700, mobileLine: "567788990" },
  { name: "Zeeshan Butt", nationality: "Pakistani", location: "Makkah", department: "QAQC", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5100, mobileAllowance: 200, carAllowance: 0, mobileLine: "568899001" },
  { name: "Adnan Sheikh", nationality: "Pakistani", location: "Riyadh", department: "Business Process", phase: "Construction", status: "Active", grade: 7, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 14600, mobileAllowance: 400, carAllowance: 1700, mobileLine: "569900112" },
  { name: "Farhan Qureshi", nationality: "Pakistani", location: "Jeddah", department: "HR & Admin", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 4950, mobileAllowance: 200, carAllowance: 0, mobileLine: "560011223" },

  { name: "Mohamed Ibrahim", nationality: "Egyptian", location: "Cairo", department: "Engineering", phase: "Design", status: "Active", grade: 7, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 15900, mobileAllowance: 400, carAllowance: 1800, mobileLine: "100122334" },
  { name: "Ahmed Fathy", nationality: "Egyptian", location: "Cairo", department: "Digital Transformation", phase: "Design", status: "Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 10600, mobileAllowance: 300, carAllowance: 1200, mobileLine: "101233445" },
  { name: "Karim Mostafa", nationality: "Egyptian", location: "Jeddah", department: "QAQC", phase: "Construction", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8500, mobileAllowance: 250, carAllowance: 600, mobileLine: "102344556" },
  { name: "Hossam El-Din", nationality: "Egyptian", location: "Riyadh", department: "Business Process", phase: "Construction", status: "Active", grade: 6, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 10100, mobileAllowance: 300, carAllowance: 1100, mobileLine: "103455667" },
  { name: "Tarek Salem", nationality: "Egyptian", location: "Dammam", department: "HSSE", phase: "Construction", status: "Active", grade: 5, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 5300, mobileAllowance: 200, carAllowance: 0, mobileLine: "104566778" },
  { name: "Mahmoud Adel", nationality: "Egyptian", location: "Cairo", department: "Project Controls", phase: "Closure", status: "Not Active", grade: 6, c1c2c5: "No", contractType: "Fixed-Term Contract", basicSalary: 9600, mobileAllowance: 300, carAllowance: 900, mobileLine: "105677889" },
  { name: "Amr Hassan", nationality: "Egyptian", location: "Makkah", department: "Procurement", phase: "Construction", status: "Active", grade: 5, c1c2c5: "No", contractType: "Manpower Supply", basicSalary: 5150, mobileAllowance: 200, carAllowance: 0, mobileLine: "106788990" },
  { name: "Osama Nabil", nationality: "Egyptian", location: "Jeddah", department: "Engineering", phase: "Testing and Commissioning", status: "Active", grade: 6, c1c2c5: "Yes", contractType: "Manpower Supply", basicSalary: 8800, mobileAllowance: 250, carAllowance: 600, mobileLine: "107899001" },
  { name: "Sherif Gomaa", nationality: "Egyptian", location: "Riyadh", department: "QAQC", phase: "Testing and Commissioning", status: "Active", grade: 7, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 16200, mobileAllowance: 400, carAllowance: 1900, mobileLine: "108900112" },
  { name: "Wael Fawzy", nationality: "Egyptian", location: "Cairo", department: "HR & Admin", phase: "Design", status: "Active", grade: 5, c1c2c5: "No", contractType: "Direct Hire", basicSalary: 6600, mobileAllowance: 250, carAllowance: 400, mobileLine: "109011223" },
];

function toEmployeeNumber(index: number): string {
  return `CEP-${(10230 + index).toString()}`;
}

function toEmail(name: string): string {
  const [first, ...rest] = name.replace("Al-", "Al").split(" ");
  const last = rest.join("").replace(/[^a-zA-Z]/g, "");
  return `${first.toLowerCase()}.${last.toLowerCase()}@cepco-sa.com`;
}

function toMobile(nationality: string, line: string): string {
  const countryCode = nationality === "Egyptian" ? "+20" : "+966";
  return `${countryCode} ${line.slice(0, 2)} ${line.slice(2, 5)} ${line.slice(5)}`;
}

export const SEED_DATA: Employee[] = RAW_ROWS.map((row, i) => ({
  employeeName: row.name,
  employeeNumber: toEmployeeNumber(i + 1),
  location: row.location,
  mobileNumber: toMobile(row.nationality, row.mobileLine),
  emailAddress: toEmail(row.name),
  projectStatus: row.status,
  projectPhase: row.phase,
  nationality: row.nationality,
  c1c2c5Holder: row.c1c2c5,
  grade: row.grade,
  basicSalary: row.basicSalary,
  mobileAllowance: row.mobileAllowance,
  carAllowance: row.carAllowance,
  department: row.department,
  contractType: row.contractType,
}));

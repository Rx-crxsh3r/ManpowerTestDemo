import * as XLSX from "xlsx";

export interface ParsedSheet {
  header: string[];
  rows: string[][];
}

export async function parseSpreadsheetFile(file: File): Promise<ParsedSheet> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[firstSheetName];

  const grid: unknown[][] = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    raw: false,
    defval: "",
    blankrows: false,
  });

  if (grid.length === 0) {
    return { header: [], rows: [] };
  }

  const [header, ...rows] = grid;

  return {
    header: header.map((cell) => String(cell ?? "").trim()),
    rows: rows.map((row) => row.map((cell) => String(cell ?? "").trim())),
  };
}

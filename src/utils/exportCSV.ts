import Papa from "papaparse";
import type { Employee } from "../types/employee";

export const exportCSV = (
  data: Employee[]
) => {
  const csv = Papa.unparse(data);

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const link =
    document.createElement("a");

  link.href =
    URL.createObjectURL(blob);

  link.download = "employees.csv";

  link.click();
};
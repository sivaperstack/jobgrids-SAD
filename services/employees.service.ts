import { mockResponse, paginate } from "./api";
import { employees } from "./mock-data";
import type { Employee } from "@/types";

export const employeeService = {
  list: ({ page = 1, pageSize = 10, search = "", status = "all" } = {}) => {
    let rows = employees;
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (e) => e.name.toLowerCase().includes(q) || e.business.toLowerCase().includes(q),
      );
    }
    if (status !== "all") rows = rows.filter((e) => e.status === status);
    return mockResponse(paginate(rows, page, pageSize));
  },
  getById: (id: string) =>
    mockResponse<Employee | undefined>(employees.find((e) => e.id === id)),
};

import { mockResponse, paginate } from "./api";
import { complaints } from "./mock-data";
import type { Complaint } from "@/types";

export const complaintService = {
  list: ({ page = 1, pageSize = 10, search = "", priority = "all", status = "all" } = {}) => {
    let rows = complaints;
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (c) => c.business.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q),
      );
    }
    if (priority !== "all") rows = rows.filter((c) => c.priority === priority);
    if (status !== "all") rows = rows.filter((c) => c.status === status);
    return mockResponse(paginate(rows, page, pageSize));
  },
  getById: (id: string) =>
    mockResponse<Complaint | undefined>(complaints.find((c) => c.id === id)),
};

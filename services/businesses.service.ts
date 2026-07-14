import { mockResponse, paginate } from "./api";
import { businesses } from "./mock-data";
import type { Business } from "@/types";

export interface BusinessQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  approval?: string;
  verification?: string;
}

export const businessService = {
  list: ({ page = 1, pageSize = 10, search = "", approval, verification }: BusinessQuery) => {
    let rows = businesses;
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.owner.toLowerCase().includes(q) ||
          b.gstNumber.toLowerCase().includes(q),
      );
    }
    if (approval && approval !== "all") rows = rows.filter((b) => b.approval === approval);
    if (verification && verification !== "all")
      rows = rows.filter((b) => b.verification === verification);
    return mockResponse(paginate(rows, page, pageSize));
  },
  getById: (id: string) =>
    mockResponse<Business | undefined>(businesses.find((b) => b.id === id)),
  updateApproval: (id: string, approval: Business["approval"]) =>
    mockResponse({ id, approval }),
};

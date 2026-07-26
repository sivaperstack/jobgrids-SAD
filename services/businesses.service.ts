import { api } from "./api";
import type { Business, Paginated } from "@/types";

export interface BusinessQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  approval?: string;
  verification?: string;
}

export const businessService = {
  list: async ({ page = 1, pageSize = 10, search = "", approval, verification }: BusinessQuery): Promise<Paginated<Business>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: pageSize.toString(),
    });
    
    const response = await api.get('/super-admin/businesses', { params });
    const { data, total } = response.data;
    
    // Map backend response to UI Business type
    let mappedData: Business[] = data.map((b: any) => ({
      id: b.publicId,
      name: b.name,
      gstNumber: b.gstNumber || "N/A",
      owner: b.owner?.fullName || "Unknown",
      email: b.owner?.emailId || "N/A",
      phone: b.owner?.mobileNumber || "N/A",
      registeredAt: b.createdAt,
      verification: b.status === 'active' ? 'verified' : (b.status === 'pending_verification' ? 'in_review' : 'unverified'),
      approval: b.status === 'active' ? 'approved' : (b.status === 'pending_verification' ? 'pending' : 'rejected'),
      city: b.city || "Unknown",
      employees: 0,
      activeJobs: b.activeJobs || 0,
      rating: 0,
      logoUrl: b.logoUrl,
      plan: "starter",
      documents: [],
      notes: [],
    }));
    
    // Client-side filtering for demo (in production, pass these to backend)
    if (search) {
      const q = search.toLowerCase();
      mappedData = mappedData.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.owner.toLowerCase().includes(q) ||
          b.gstNumber.toLowerCase().includes(q),
      );
    }
    if (approval && approval !== "all") mappedData = mappedData.filter((b) => b.approval === approval);
    if (verification && verification !== "all") mappedData = mappedData.filter((b) => b.verification === verification);

    return {
      data: mappedData,
      total: total,
      page,
      pageSize,
    };
  },
  getById: async (id: string): Promise<Business | undefined> => {
    try {
      const response = await api.get(`/super-admin/businesses/${id}`);
      const b = response.data;
      return {
        id: b.publicId,
        name: b.name,
        gstNumber: b.gstNumber || "N/A",
        owner: b.owner?.fullName || "Unknown",
        email: b.owner?.emailId || "N/A",
        phone: b.owner?.mobileNumber || "N/A",
        registeredAt: b.createdAt,
        verification: b.status === 'active' ? 'verified' : (b.status === 'pending_verification' ? 'in_review' : 'unverified'),
        approval: b.status === 'active' ? 'approved' : (b.status === 'pending_verification' ? 'pending' : 'rejected'),
        city: b.city || "Unknown",
        employees: 0,
        activeJobs: b.activeJobs || 0,
        rating: 0,
        logoUrl: b.logoUrl,
        plan: "starter",
        documents: [],
        notes: [],
      };
    } catch (e) {
      return undefined;
    }
  },
  updateApproval: async (id: string, approval: Business["approval"]) => {
    if (approval === 'approved') {
      await api.patch(`/super-admin/businesses/${id}/approve`);
    } else if (approval === 'rejected') {
      await api.patch(`/super-admin/businesses/${id}/deactivate`);
    }
    return { id, approval };
  },
};

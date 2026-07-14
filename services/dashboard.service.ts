import { mockResponse } from "./api";
import {
  kpis,
  registrationsSeries,
  jobsSeries,
  applicationsSeries,
  revenueSeries,
  complaintTrendSeries,
  ratingsSeries,
  businesses,
  employees,
  complaints,
  jobs,
} from "./mock-data";

export const dashboardService = {
  getKpis: () => mockResponse(kpis),
  getCharts: () =>
    mockResponse({
      registrations: registrationsSeries,
      jobs: jobsSeries,
      applications: applicationsSeries,
      revenue: revenueSeries,
      complaints: complaintTrendSeries,
      ratings: ratingsSeries,
    }),
  getRecent: () =>
    mockResponse({
      businesses: businesses.slice(0, 6),
      employees: employees.slice(0, 6),
      pendingApprovals: businesses
        .filter((b) => b.approval === "pending")
        .slice(0, 6),
      complaints: complaints.slice(0, 6),
      jobs: jobs.slice(0, 6),
    }),
};

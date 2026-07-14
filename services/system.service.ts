import { mockResponse, paginate } from "./api";
import {
  auditLogs,
  notifications,
  jobs,
  applications,
  revenueSeries,
  planDistribution,
} from "./mock-data";

export const systemService = {
  auditLogs: ({ page = 1, pageSize = 10, search = "" } = {}) => {
    let rows = auditLogs;
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (l) => l.admin.toLowerCase().includes(q) || l.action.toLowerCase().includes(q),
      );
    }
    return mockResponse(paginate(rows, page, pageSize));
  },
  notifications: () => mockResponse(notifications),
  jobs: ({ page = 1, pageSize = 10 } = {}) => mockResponse(paginate(jobs, page, pageSize)),
  applications: ({ page = 1, pageSize = 10 } = {}) =>
    mockResponse(paginate(applications, page, pageSize)),
  revenue: () =>
    mockResponse({ series: revenueSeries, plans: planDistribution }),
};

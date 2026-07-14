import type {
  Business,
  Employee,
  Job,
  Application,
  Complaint,
  AuditLog,
  NotificationItem,
  Kpi,
  SeriesPoint,
  RevenuePlan,
} from "@/types";

// Deterministic pseudo-random so mock data is stable between renders.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rnd = seeded(42);
const pick = <T>(arr: T[]) => arr[Math.floor(rnd() * arr.length)];
const int = (min: number, max: number) =>
  Math.floor(rnd() * (max - min + 1)) + min;

const COMPANIES = [
  "Northwind Logistics",
  "Cobalt Facilities",
  "Meridian Staffing",
  "Ironwood Contractors",
  "Bluepeak Retail",
  "Harbor Hospitality",
  "Vertex Cleaning Co",
  "Summit Security",
  "Fernback Warehousing",
  "Lumen Events",
  "Kettle & Co Catering",
  "Dockside Freight",
  "Arclight Manufacturing",
  "Rosewood Care",
  "Pinewood Retail Group",
  "Cascade Delivery",
  "Trailhead Outdoors",
  "Granite Construction",
  "Silverline Transit",
  "Maple Grove Farms",
];
const NAMES = [
  "Aisha Rahman",
  "Marcus Lee",
  "Priya Nair",
  "Diego Alvarez",
  "Chen Wei",
  "Fatima Noor",
  "Liam O'Brien",
  "Sofia Rossi",
  "Kwame Mensah",
  "Hana Kim",
  "Omar Haddad",
  "Elena Petrova",
  "Noah Bennett",
  "Zara Sheikh",
  "Tomas Novak",
  "Grace Okafor",
  "Ivan Petrov",
  "Mei Tanaka",
  "Samuel Adeyemi",
  "Clara Fischer",
];
const CITIES = [
  "Austin",
  "Denver",
  "Seattle",
  "Chicago",
  "Atlanta",
  "Boston",
  "Portland",
  "Phoenix",
];
const ADMINS = ["S. Kapoor", "R. Daniels", "M. Osei", "L. Bianchi"];

const daysAgo = (n: number) =>
  new Date(Date.now() - n * 86400000).toISOString();

export const businesses: Business[] = Array.from({ length: 48 }).map((_, i) => {
  const name = COMPANIES[i % COMPANIES.length] + (i >= COMPANIES.length ? " II" : "");
  const approval = pick<Business["approval"]>([
    "pending",
    "approved",
    "approved",
    "rejected",
    "more_info",
  ]);
  return {
    id: `BUS-${1000 + i}`,
    name,
    gstNumber: `29ABCDE${1000 + i}F1Z${int(1, 9)}`,
    owner: pick(NAMES),
    email: `owner${i}@${name.toLowerCase().replace(/[^a-z]/g, "")}.com`,
    phone: `+1 (${int(200, 989)}) ${int(200, 989)}-${int(1000, 9999)}`,
    registeredAt: daysAgo(int(1, 240)),
    verification: pick(["verified", "unverified", "in_review"]),
    approval,
    city: pick(CITIES),
    employees: int(4, 320),
    activeJobs: int(0, 40),
    rating: Number((3.4 + rnd() * 1.6).toFixed(1)),
    plan: pick(["starter", "growth", "enterprise"]),
    documents: [
      {
        id: `DOC-${i}-1`,
        name: "GST Certificate.pdf",
        type: "pdf",
        category: "Tax",
        url: "#",
        uploadedAt: daysAgo(int(1, 200)),
        verified: rnd() > 0.4,
      },
      {
        id: `DOC-${i}-2`,
        name: "Business License.pdf",
        type: "pdf",
        category: "Legal",
        url: "#",
        uploadedAt: daysAgo(int(1, 200)),
        verified: rnd() > 0.5,
      },
      {
        id: `DOC-${i}-3`,
        name: "Owner ID.jpg",
        type: "image",
        category: "Identity",
        url: "#",
        uploadedAt: daysAgo(int(1, 200)),
        verified: rnd() > 0.5,
      },
    ],
    notes:
      rnd() > 0.5
        ? [
            {
              id: `NOTE-${i}`,
              author: pick(ADMINS),
              message: "Awaiting updated GST certificate before final approval.",
              createdAt: daysAgo(int(1, 30)),
            },
          ]
        : [],
  };
});

export const employees: Employee[] = Array.from({ length: 60 }).map((_, i) => ({
  id: `EMP-${2000 + i}`,
  name: pick(NAMES),
  email: `emp${i}@workmail.com`,
  phone: `+1 (${int(200, 989)}) ${int(200, 989)}-${int(1000, 9999)}`,
  business: pick(COMPANIES),
  businessId: `BUS-${1000 + int(0, 20)}`,
  rating: Number((3.2 + rnd() * 1.8).toFixed(1)),
  completedJobs: int(0, 180),
  kyc: pick(["verified", "pending", "rejected"]),
  status: pick(["active", "active", "suspended", "blocked", "inactive"]),
  joinedAt: daysAgo(int(5, 400)),
}));

export const jobs: Job[] = Array.from({ length: 40 }).map((_, i) => ({
  id: `JOB-${3000 + i}`,
  title: pick([
    "Warehouse Associate",
    "Delivery Driver",
    "Event Steward",
    "Security Guard",
    "Cleaner",
    "Line Cook",
    "Forklift Operator",
    "Care Assistant",
  ]),
  business: pick(COMPANIES),
  location: pick(CITIES),
  applicants: int(0, 120),
  status: pick(["open", "in_progress", "completed", "cancelled"]),
  postedAt: daysAgo(int(1, 90)),
  budget: int(800, 9000),
}));

export const applications: Application[] = Array.from({ length: 50 }).map(
  (_, i) => ({
    id: `APP-${4000 + i}`,
    candidate: pick(NAMES),
    job: pick(["Warehouse Associate", "Delivery Driver", "Security Guard", "Cleaner"]),
    business: pick(COMPANIES),
    status: pick(["applied", "shortlisted", "hired", "rejected"]),
    appliedAt: daysAgo(int(1, 45)),
    matchScore: int(48, 99),
  }),
);

export const complaints: Complaint[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `CMP-${5000 + i}`,
  reference: `#C-${5000 + i}`,
  business: pick(COMPANIES),
  employee: pick(NAMES),
  subject: pick([
    "No-show on scheduled shift",
    "Payment dispute",
    "Unprofessional conduct",
    "Safety concern on site",
    "Incorrect job details",
  ]),
  priority: pick(["high", "medium", "low"]),
  status: pick(["open", "investigating", "resolved", "rejected"]),
  assignedAdmin: pick(ADMINS),
  createdAt: daysAgo(int(1, 60)),
  timeline: [
    {
      id: `T-${i}-1`,
      actor: pick(NAMES),
      action: "Complaint filed",
      at: daysAgo(int(20, 60)),
    },
    {
      id: `T-${i}-2`,
      actor: pick(ADMINS),
      action: "Assigned to admin",
      at: daysAgo(int(10, 19)),
    },
    {
      id: `T-${i}-3`,
      actor: pick(ADMINS),
      action: "Investigation started",
      detail: "Requested shift logs from business.",
      at: daysAgo(int(1, 9)),
    },
  ],
}));

export const auditLogs: AuditLog[] = Array.from({ length: 40 }).map((_, i) => ({
  id: `LOG-${6000 + i}`,
  admin: pick(ADMINS),
  action: pick([
    "Approved business",
    "Rejected business",
    "Suspended employee",
    "Resolved complaint",
    "Updated settings",
    "Exported report",
    "Reset password",
  ]),
  module: pick(["Businesses", "Employees", "Complaints", "Settings", "Reports"]),
  ip: `192.168.${int(0, 255)}.${int(1, 254)}`,
  device: pick(["Chrome · macOS", "Firefox · Windows", "Safari · iOS", "Edge · Windows"]),
  at: daysAgo(int(0, 20)),
}));

export const notifications: NotificationItem[] = Array.from({ length: 24 }).map(
  (_, i) => ({
    id: `NTF-${7000 + i}`,
    channel: pick(["in_app", "email", "sms"]),
    title: pick([
      "New business awaiting approval",
      "High-priority complaint escalated",
      "Weekly revenue report ready",
      "KYC verification failed",
      "Subscription renewed",
    ]),
    body: "Tap to review the details and take action from the relevant module.",
    read: rnd() > 0.5,
    createdAt: daysAgo(int(0, 14)),
  }),
);

// -------- Dashboard aggregates --------

const spark = () => Array.from({ length: 12 }).map(() => int(20, 100));

export const kpis: Kpi[] = [
  { id: "total_businesses", label: "Total Businesses", value: 1284, format: "number", trend: { value: 8.2, direction: "up" }, sparkline: spark(), icon: "Building2" },
  { id: "active_businesses", label: "Active Businesses", value: 1098, format: "number", trend: { value: 5.1, direction: "up" }, sparkline: spark(), icon: "CircleCheck" },
  { id: "pending_approvals", label: "Pending Approvals", value: 12, format: "number", trend: { value: 3.0, direction: "down" }, sparkline: spark(), icon: "BadgeCheck" },
  { id: "employees", label: "Employees", value: 18420, format: "compact", trend: { value: 12.4, direction: "up" }, sparkline: spark(), icon: "Users" },
  { id: "active_jobs", label: "Active Jobs", value: 742, format: "number", trend: { value: 2.3, direction: "up" }, sparkline: spark(), icon: "Briefcase" },
  { id: "applications", label: "Applications", value: 9631, format: "compact", trend: { value: 6.7, direction: "up" }, sparkline: spark(), icon: "FileText" },
  { id: "complaints", label: "Complaints", value: 58, format: "number", trend: { value: 4.4, direction: "down" }, sparkline: spark(), icon: "MessageSquareWarning" },
  { id: "revenue", label: "Revenue (MRR)", value: 486300, format: "currency", trend: { value: 9.8, direction: "up" }, sparkline: spark(), icon: "Wallet" },
  { id: "blocked_users", label: "Blocked Users", value: 34, format: "number", trend: { value: 1.2, direction: "up" }, sparkline: spark(), icon: "ShieldBan" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const registrationsSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  businesses: int(40, 160),
  employees: int(200, 900),
}));

export const jobsSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  posted: int(120, 420),
  completed: int(90, 360),
}));

export const applicationsSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  applications: int(400, 1400),
}));

export const revenueSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  revenue: int(240000, 520000),
}));

export const complaintTrendSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  open: int(10, 60),
  resolved: int(20, 80),
}));

export const ratingsSeries: SeriesPoint[] = MONTHS.map((m) => ({
  label: m,
  rating: Number((3.8 + rnd() * 1).toFixed(2)),
}));

export const planDistribution: RevenuePlan[] = [
  { name: "Starter", subscribers: 612, mrr: 61200, share: 42 },
  { name: "Growth", subscribers: 431, mrr: 172400, share: 33 },
  { name: "Enterprise", subscribers: 241, mrr: 252700, share: 25 },
];

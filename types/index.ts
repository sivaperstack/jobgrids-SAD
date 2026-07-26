// ---------------------------------------------------------------------------
// Shared domain types for the Super Admin Dashboard.
// These mirror the shape a REST backend would return, so swapping the mock
// services for real endpoints needs no changes in the UI layer.
// ---------------------------------------------------------------------------

export type ID = string;

export type ApprovalStatus = "pending" | "approved" | "rejected" | "more_info";
export type VerificationStatus = "verified" | "unverified" | "in_review";
export type AccountStatus = "active" | "suspended" | "blocked" | "inactive";
export type KycStatus = "verified" | "pending" | "rejected";
export type Priority = "high" | "medium" | "low";
export type ComplaintStatus =
  | "open"
  | "investigating"
  | "resolved"
  | "rejected";
export type JobStatus = "open" | "in_progress" | "completed" | "cancelled";
export type ApplicationStatus =
  | "applied"
  | "shortlisted"
  | "hired"
  | "rejected";

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface Trend {
  value: number; // percentage change
  direction: "up" | "down";
}

export interface Kpi {
  id: string;
  label: string;
  value: number;
  format: "number" | "currency" | "compact";
  trend: Trend;
  sparkline: number[];
  icon: string; // lucide icon name
}

export interface SeriesPoint {
  label: string;
  [key: string]: string | number;
}

export interface Business {
  id: ID;
  name: string;
  gstNumber: string;
  owner: string;
  email: string;
  phone: string;
  registeredAt: string;
  verification: VerificationStatus;
  approval: ApprovalStatus;
  city: string;
  employees: number;
  activeJobs: number;
  rating: number;
  logoUrl?: string | null;
  plan: "starter" | "growth" | "enterprise";
  documents: BusinessDocument[];
  notes: AdminNote[];
}

export interface BusinessDocument {
  id: ID;
  name: string;
  type: "pdf" | "image";
  category: string;
  url: string;
  uploadedAt: string;
  verified: boolean;
}

export interface AdminNote {
  id: ID;
  author: string;
  message: string;
  createdAt: string;
}

export interface Employee {
  id: ID;
  name: string;
  email: string;
  phone: string;
  business: string;
  businessId: ID;
  rating: number;
  completedJobs: number;
  kyc: KycStatus;
  status: AccountStatus;
  joinedAt: string;
  avatar?: string;
}

export interface Job {
  id: ID;
  title: string;
  business: string;
  location: string;
  applicants: number;
  status: JobStatus;
  postedAt: string;
  budget: number;
}

export interface Application {
  id: ID;
  candidate: string;
  job: string;
  business: string;
  status: ApplicationStatus;
  appliedAt: string;
  matchScore: number;
}

export interface Complaint {
  id: ID;
  reference: string;
  business: string;
  employee: string;
  subject: string;
  priority: Priority;
  status: ComplaintStatus;
  assignedAdmin: string;
  createdAt: string;
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  id: ID;
  actor: string;
  action: string;
  detail?: string;
  at: string;
}

export interface RevenuePlan {
  name: string;
  subscribers: number;
  mrr: number;
  share: number;
}

export interface NotificationItem {
  id: ID;
  channel: "in_app" | "email" | "sms";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: ID;
  admin: string;
  action: string;
  module: string;
  ip: string;
  device: string;
  at: string;
}

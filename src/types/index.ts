// Authentication & User Types
export enum UserRole {
  CLIENT = 'CLIENT',
  SPECIALIST = 'SPECIALIST',
  ADMIN = 'ADMIN',
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum SubscriptionStatus {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpecialistProfile extends User {
  licenseNumber: string;
  specialization: string;
  verificationStatus: VerificationStatus;
  subscriptionStatus: SubscriptionStatus;
  licenseDocumentUrl?: string;
  idDocumentUrl?: string;
  bio?: string;
  yearsOfExperience?: number;
  status?: 'Active' | 'Suspended';
}

export interface ClientProfile extends User {
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  status?: 'Active' | 'Suspended';
}

export interface AdminProfile extends User {
  permissions?: string[];
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

// Care Request Types
export interface CareRequestStep1 {
  patientName: string;
  patientAge: number;
  medicalCondition: string;
  mobilityLevel: 'FULLY_MOBILE' | 'PARTIALLY_MOBILE' | 'IMMOBILE';
}

export interface CareRequestStep2 {
  serviceType: 'HOMECARE' | 'NURSING' | 'ELDERLY_CARE';
  startDate: string;
  endDate: string;
  requiredHoursPerDay: number;
  schedule: 'WEEKDAYS' | 'WEEKENDS' | 'ALL_DAYS';
}

export interface CareRequestStep3 {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  email: string;
}

export interface CareRequest {
  id: string;
  clientId: string;
  step1: CareRequestStep1;
  step2: CareRequestStep2;
  step3: CareRequestStep3;
  status: 'PENDING' | 'NEGOTIATION' | 'AGREED' | 'POSTED';
  createdAt: string;
  updatedAt: string;
}

// Job Posting Types
export interface JobPosting {
  id: string;
  careRequestId: string;
  title: string;
  description: string;
  serviceType: string;
  location: string;
  startDate: string;
  endDate: string;
  hourlyRate: number;
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  applicants: JobApplication[];
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  specialistId: string;
  specialist?: SpecialistProfile;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  appliedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

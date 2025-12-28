
export enum UserRole {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialization?: string; // For doctors
  bloodGroup?: string; // For patients
}

export interface MedicalReport {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  testType: string;
  date: string;
  status: 'Pending' | 'Ready' | 'Reviewed';
  fileUrl: string;
  summary?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  purpose: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalDoctors: number;
  totalReports: number;
  pendingAppointments: number;
}

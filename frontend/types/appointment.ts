export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Appointment {
  _id: string;
  patientName: string;
  doctorName: string;
  date: string;        // ISO string (YYYY-MM-DD)
  time: string;        // e.g. "10:30 AM"
  status?: AppointmentStatus;
  reason?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}


import React from 'react';
import { UserRole, User, MedicalReport, Appointment } from './types';

export const MOCK_USERS: User[] = [
  { id: 'p1', name: 'John Doe', email: 'john@example.com', role: UserRole.PATIENT, bloodGroup: 'O+' },
  { id: 'd1', name: 'Dr. Sarah Smith', email: 'sarah@medivault.com', role: UserRole.DOCTOR, specialization: 'Cardiology' },
  { id: 'a1', name: 'Admin User', email: 'admin@medivault.com', role: UserRole.ADMIN }
];

export const MOCK_REPORTS: MedicalReport[] = [
  { 
    id: 'r1', 
    patientId: 'p1', 
    patientName: 'John Doe', 
    doctorName: 'Dr. Sarah Smith', 
    testType: 'Blood Glucose Test', 
    date: '2024-05-15', 
    status: 'Ready', 
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
  },
  { 
    id: 'r2', 
    patientId: 'p1', 
    patientName: 'John Doe', 
    doctorName: 'Dr. Alan Vance', 
    testType: 'Chest X-Ray', 
    date: '2024-05-10', 
    status: 'Reviewed', 
    fileUrl: 'https://picsum.photos/800/600' 
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'ap1',
    patientId: 'p1',
    patientName: 'John Doe',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Smith',
    date: '2024-06-20',
    time: '10:00 AM',
    status: 'Scheduled',
    purpose: 'Routine Follow-up'
  }
];

export const NAV_LINKS = {
  [UserRole.PATIENT]: [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Medical Reports', path: '/reports', icon: '📄' },
    { label: 'Appointments', path: '/appointments', icon: '📅' },
    { label: 'AI Health Guide', path: '/ai-assistant', icon: '🤖' },
  ],
  [UserRole.DOCTOR]: [
    { label: 'My Patients', path: '/patients', icon: '👥' },
    { label: 'Schedule', path: '/appointments', icon: '📅' },
    { label: 'Reports Management', path: '/reports', icon: '📄' },
  ],
  [UserRole.ADMIN]: [
    { label: 'System Overview', path: '/dashboard', icon: '📈' },
    { label: 'User Management', path: '/users', icon: '🛡️' },
    { label: 'Upload Reports', path: '/reports/upload', icon: '📤' },
    { label: 'Appointment list', path: '/AppointmentList', icon: '📅' },
  ]
};
